using Dapper;
using MediatR;
using MediatR.Pipeline;
using Microsoft.EntityFrameworkCore;
using StargateAPI.Business.Data;
using StargateAPI.Controllers;
using System.Net;

namespace StargateAPI.Business.Commands
{
    public class CreateAstronautDuty : IRequest<CreateAstronautDutyResult>
    {
        public required string Name { get; set; }

        public required string Rank { get; set; }

        public required string DutyTitle { get; set; }

        public DateTime DutyStartDate { get; set; }
    }

    public class CreateAstronautDutyPreProcessor : IRequestPreProcessor<CreateAstronautDuty>
    {
        private readonly StargateContext _context;

        public CreateAstronautDutyPreProcessor(StargateContext context)
        {
            _context = context;
        }

        public async Task Process(CreateAstronautDuty request, CancellationToken cancellationToken)
        {
            var person = await _context.People.AsNoTracking().FirstOrDefaultAsync(z => z.Name == request.Name, cancellationToken);

            if (person is null) throw new BadHttpRequestException("Bad Request");

            var verifyNoPreviousDuty = await _context.AstronautDuties.AsNoTracking().FirstOrDefaultAsync(z => z.DutyTitle == request.DutyTitle && z.DutyStartDate == request.DutyStartDate, cancellationToken);

            if (verifyNoPreviousDuty is not null) throw new BadHttpRequestException("Bad Request");

            if (request.DutyStartDate > DateTime.Today)
                throw new BadHttpRequestException("Duty start date cannot be in the future");

            var astronautDetail = await _context.AstronautDetails.AsNoTracking().FirstOrDefaultAsync(a => a.PersonId == person.Id, cancellationToken);

            if (astronautDetail != null && request.DutyStartDate < astronautDetail.CareerStartDate)
                throw new BadHttpRequestException("Duty start date cannot be before career start date");

            var validRanks = new[] { "Commander", "Captain", "Lieutenant", "Ensign", "RETIRED" };
            if (!validRanks.Contains(request.Rank))
                throw new BadHttpRequestException("Invalid rank");
        }
    }

    public class CreateAstronautDutyHandler : IRequestHandler<CreateAstronautDuty, CreateAstronautDutyResult>
    {
        private readonly StargateContext _context;

        public CreateAstronautDutyHandler(StargateContext context)
        {
            _context = context;
        }

        public async Task<CreateAstronautDutyResult> Handle(CreateAstronautDuty request, CancellationToken cancellationToken)
        {
            var person = await _context.People.AsNoTracking().FirstOrDefaultAsync(p => p.Name == request.Name, cancellationToken);

            if (person == null)
            {
                throw new BadHttpRequestException("Person not found");
            }

            var astronautDetail = await _context.AstronautDetails.AsNoTracking().FirstOrDefaultAsync(a => a.PersonId == person.Id, cancellationToken);

            if (astronautDetail == null)
            {
                astronautDetail = new AstronautDetail
                {
                    PersonId = person.Id,
                    CurrentDutyTitle = request.DutyTitle,
                    CurrentRank = request.Rank,
                    CareerStartDate = request.DutyStartDate.Date
                };

                if (request.DutyTitle == "RETIRED")
                {
                    astronautDetail.CareerEndDate = request.DutyStartDate.Date;
                }

                await _context.AstronautDetails.AddAsync(astronautDetail, cancellationToken);
            }
            else
            {
                var updatedDetail = new AstronautDetail
                {
                    Id = astronautDetail.Id,
                    PersonId = astronautDetail.PersonId,
                    CurrentDutyTitle = request.DutyTitle,
                    CurrentRank = request.Rank,
                    CareerStartDate = astronautDetail.CareerStartDate,
                    CareerEndDate = request.DutyTitle == "RETIRED" ? request.DutyStartDate.AddDays(-1).Date : astronautDetail.CareerEndDate
                };

                _context.AstronautDetails.Update(updatedDetail);
            }

            var astronautDuty = await _context.AstronautDuties.AsNoTracking().Where(d => d.PersonId == person.Id).OrderByDescending(d => d.DutyStartDate).FirstOrDefaultAsync(cancellationToken);

            if (astronautDuty != null)
            {
                var updatedDuty = new AstronautDuty
                {
                    Id = astronautDuty.Id,
                    PersonId = astronautDuty.PersonId,
                    Rank = astronautDuty.Rank,
                    DutyTitle = astronautDuty.DutyTitle,
                    DutyStartDate = astronautDuty.DutyStartDate,
                    DutyEndDate = request.DutyStartDate.AddDays(-1).Date
                };

                _context.AstronautDuties.Update(updatedDuty);
            }

            var newAstronautDuty = new AstronautDuty
            {
                PersonId = person.Id,
                Rank = request.Rank,
                DutyTitle = request.DutyTitle,
                DutyStartDate = request.DutyStartDate.Date,
                DutyEndDate = null
            };

            await _context.AstronautDuties.AddAsync(newAstronautDuty, cancellationToken);
            await _context.SaveChangesAsync(cancellationToken);

            return new CreateAstronautDutyResult
            {
                Id = newAstronautDuty.Id
            };
        }
    }

    public class CreateAstronautDutyResult : BaseResponse
    {
        public int? Id { get; set; }
    }
}
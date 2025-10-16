using MediatR;
using Microsoft.EntityFrameworkCore;
using StargateAPI.Business.Data;
using StargateAPI.Controllers;
using System.Net;

namespace StargateAPI.Business.Commands
{
    public class UpdatePerson : IRequest<UpdatePersonResult>
    {
        public int Id { get; set; }
        public required string Name { get; set; }
    }

    public class UpdatePersonHandler : IRequestHandler<UpdatePerson, UpdatePersonResult>
    {
        private readonly StargateContext _context;

        public UpdatePersonHandler(StargateContext context)
        {
            _context = context;
        }

        public async Task<UpdatePersonResult> Handle(UpdatePerson request, CancellationToken cancellationToken)
        {
            var person = await _context.People.FirstOrDefaultAsync(p => p.Id == request.Id, cancellationToken);

            if (person == null)
            {
                throw new BadHttpRequestException("Person not found");
            }

            
            var duplicateName = await _context.People
                .AnyAsync(p => p.Name == request.Name && p.Id != request.Id, cancellationToken);

            if (duplicateName)
            {
                throw new BadHttpRequestException("A person with this name already exists");
            }

            person.Name = request.Name;
            _context.People.Update(person);
            await _context.SaveChangesAsync(cancellationToken);

            return new UpdatePersonResult
            {
                Id = person.Id,
                Name = person.Name
            };
        }
    }

    public class UpdatePersonResult : BaseResponse
    {
        public int Id { get; set; }
        public string Name { get; set; } = string.Empty;
    }
}
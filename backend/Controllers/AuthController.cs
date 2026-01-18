using Microsoft.AspNetCore.Mvc;
using backend.Models;

namespace backend.Controllers
{
	[ApiController]
	[Route("api/[controller]")]
	public class AuthenticationController : ControllerBase
	{
		private static int _nextId = 3;
		private static readonly List<User> users = new()
		{
			new User { Id = 1, Username = "Huzaifa", Password = "123", Email = "huzaifa@gmail.com" },
			new User { Id = 2, Username = "Abdurahman", Password = "123", Email = "dfghjk@gmail.com" }
		};

		[HttpGet]
		public ActionResult<List<User>> GetUsers()
		{
			return users;
		}


		[HttpGet("{id}")]
		public ActionResult<User> GetUser(long id)
		{
			var user = users.FirstOrDefault(u => u.Id == id);
			if (user == null)
				return NotFound("User not found");
			return user;
		}

		[HttpPost]
		public ActionResult<User> PostUser(User user)
		{
			user.Id = _nextId++;
			users.Add(user);
			return CreatedAtAction(nameof(GetUser), new { id = user.Id }, user);
		}

		[HttpDelete("{id}")]
		public ActionResult DeleteUser(long id)
		{
			var user = users.FirstOrDefault(u => u.Id == id);
			if (user == null)
				return NotFound("User not found");

			users.Remove(user);
			return NoContent();
		}

		[HttpPut("{id}")]
		public ActionResult UpdateUser(long id, User update)
		{
			var user = users.FirstOrDefault(u => u.Id == id);
			if (user == null)
				return NotFound("User not found");

			user.Username = update.Username;
			user.Password = update.Password;
			user.Email = update.Email;

			return NoContent();
		}
	}
}
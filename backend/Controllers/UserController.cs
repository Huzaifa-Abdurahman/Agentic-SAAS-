using Microsoft.AspNetCore.Mvc;
using backend.DAL;

namespace backend.Models
{
	[ApiController]
	[Route("api/[controller]")]
	public class UserController : ControllerBase
	{
		[HttpGet]
		public ActionResult<List<Models.User>> GetUsers()
		{
			var users = new List<User>();
			using var conn = Database.GetConnection();
			using var cmd = conn.CreateCommand();
			cmd.CommandText = @"SELECT Id, Username, Password, Email FROM user";

			using var reader = cmd.ExecuteReader();
			while (reader.Read())
			{
				users.Add(new User
				{
					Id = reader.GetInt32(0),
					Username = reader.GetString(1),
					Password = reader.GetString(2),
					Email = reader.GetString(3),
				});
			}

			return Ok(users);
		}

		[HttpGet("{id}")]
		public ActionResult<User> GetUser(int id)
		{
			using var conn = Database.GetConnection();
			using var cmd = conn.CreateCommand();
			cmd.CommandText = @"SELECT Id, Username, Password, Email FROM user WHERE Id = $id";
			cmd.Parameters.AddWithValue("$id", id);

			using var reader = cmd.ExecuteReader();
			if (!reader.Read())
				return NotFound();

			return new User
			{
				Id = reader.GetInt32(0),
				Username = reader.GetString(1),
				Password = reader.GetString(2),
				Email = reader.GetString(3),
			};
		}

		[HttpPost]
		public ActionResult<User> PostUser(User user)
		{
			using var conn = Database.GetConnection();
			using var cmd = conn.CreateCommand();
			cmd.CommandText =
				@"INSERT INTO user (Username, Password, Email) 
                  VALUES ($username, $password, $email); 
                  SELECT last_insert_rowid();";
			cmd.Parameters.AddWithValue("$username", user.Username);
			cmd.Parameters.AddWithValue("$password", user.Password);
			cmd.Parameters.AddWithValue("$email", user.Email);

			user.Id = Convert.ToInt32(cmd.ExecuteScalar());
			return CreatedAtAction(nameof(GetUser), new { id = user.Id }, user);
		}

		[HttpPut("{id}")]
		public IActionResult PutUser(int id, User user)
		{
			if (id != user.Id)
				return BadRequest();

			using var conn = Database.GetConnection();
			using var cmd = conn.CreateCommand();

			cmd.CommandText =
				@"UPDATE user 
                  SET Username = $username, Password = $password, Email = $email 
                  WHERE Id = $id";

			cmd.Parameters.AddWithValue("$id", user.Id);
			cmd.Parameters.AddWithValue("$username", user.Username);
			cmd.Parameters.AddWithValue("$password", user.Password);
			cmd.Parameters.AddWithValue("$email", user.Email);

			int rows = cmd.ExecuteNonQuery();
			if (rows == 0)
				return NotFound();

			return NoContent();
		}

		[HttpDelete("{id}")]
		public IActionResult DeleteUser(int id)
		{
			using var conn = Database.GetConnection();
			using var cmd = conn.CreateCommand();
			cmd.CommandText = "DELETE FROM user WHERE Id = $id";
			cmd.Parameters.AddWithValue("$id", id);

			int rows = cmd.ExecuteNonQuery();
			if (rows == 0)
				return NotFound();

			return NoContent();
		}
	}
}

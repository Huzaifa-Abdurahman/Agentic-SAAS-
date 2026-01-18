using System.Security.Cryptography.X509Certificates;
using backend.DAL;
using Microsoft.AspNetCore.Mvc;

namespace backend.Models
{
    [ApiController]
    [Route("api/[controller]")]
    public class StdController : ControllerBase
    {
        [HttpGet]
        public IActionResult getuser()
        {
            using var conn =Database1.GetConnection();
            var cmd=conn.CreateCommand();
            cmd.CommandText=@"SELECT * FROM std";
            using var reader=cmd.ExecuteReader();
            var users=new List<Std>();
            while(reader.Read()){
                users.Add(new Std{
                    Id=reader.GetInt32(0),
                    Name=reader.GetString(1),
                    Email=reader.GetString(2),

                });
            }
            return Ok(users);
        }
        [HttpPost]
        public IActionResult create(Std std)
        {
            using var conn =Database1.GetConnection();
            var cmd=conn.CreateCommand();
            cmd.CommandText="Insert INTO std (Name,Email) VALUES(@name,@email)";
            cmd.Parameters.AddWithValue("@name",std.Name);
            cmd.Parameters.AddWithValue("@email",std.Email);
            cmd.ExecuteNonQuery();
            return Ok(std);
        }
        [HttpPut("{id}")]
        public IActionResult update(int id,Std std)
        {
            using var conn =Database1.GetConnection();
            var cmd=conn.CreateCommand();
            cmd.CommandText="UPDATE std SET Name=@name, Email=@email Where id=@id";
            cmd.Parameters.AddWithValue("@name",std.Name);
            cmd.Parameters.AddWithValue("@email",std.Email);
            cmd.Parameters.AddWithValue("@id",id);
            cmd.ExecuteNonQuery();
            return Ok();
            
        }

        [HttpDelete("{id}")]
        public IActionResult del(int id)
        {
            using var conn =Database1.GetConnection();
            var cmd=conn.CreateCommand();
            cmd.CommandText="DELETE FROM std Where id=@id";
            cmd.Parameters.AddWithValue("@id",id);
            cmd.ExecuteNonQuery();
            return Ok();
            
        }



    }
}

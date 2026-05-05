using Microsoft.AspNetCore.Mvc;

namespace backend_lab15.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class StateController : ControllerBase
    {
        // cookie

        // POST /api/state/cookie?name=
        [HttpPost("cookie")]
        public IActionResult SetCookie([FromQuery] string name)
        {
            var options = new CookieOptions
            {
                Expires = DateTimeOffset.UtcNow.AddDays(1),
                HttpOnly = false,
                IsEssential = true
            };
            Response.Cookies.Append("username", name, options);

            return Ok(new { message = $"куки сохранены - username : {name}" });


        }

        // GET /api/state/cookie

        [HttpGet("cookie")]
        public IActionResult GetCookie()
        {
            var name = Request.Cookies["username"];

            if (name == null)
            {
                return NotFound(new { message = "куки не найдены" });
            }

            return Ok(new { username = name });
        }

        // DELETE /api/state/cookie

        [HttpDelete("cookie")]
        public IActionResult DeleteCookie()
        {
            Response.Cookies.Delete("username");
            return Ok(new { message = "куки удалены" });
        }

        // сессии

        // POST /api/state/session?value=
        [HttpPost("session")]
        public IActionResult SetSession([FromQuery] string value)
        {
            HttpContext.Session.SetString("sessionData", value);
            return Ok(new { message = $"сессия сохранена - {value}" });
        }

        // GET /api/state/session

        [HttpGet("session")]
        public IActionResult GetSession()
        {
            var value = HttpContext.Session.GetString("sessionData");

            if (value == null)
            {
                return NotFound(new { message = "данные сессии не найдены" });
            }
            return Ok(new {sessionData =  value});
        }

        // DELETE /api/state/session

        [HttpDelete("session")]
        public IActionResult ClearSession()
        {
            HttpContext.Session.Clear();
            return Ok(new { message = "сессия очищена" });
        }
    }
}

using EventBookingSystem.Dtos;
using EventBookingSystem.DTOs.Auth;
using EventBookingSystem.Services.AuthService;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;

namespace EventBookingSystem.Controllers;

[ApiController]
[Route("api/auth")]
public class AuthController : ControllerBase
{
    private readonly IAuthService _authService;

    public AuthController(IAuthService authService)
    {
        _authService = authService;
    }

    // ADMIN creates employee
    [Authorize(Roles = "ADMIN")]
    [HttpPost("create-employee")]
    public async Task<IActionResult> CreateEmployee(CreateEmployeeDto dto)
    {
        var user = await _authService.CreateEmployeeAsync(
            dto.Name,
            dto.Email,
            dto.Department);

        return Ok(new { user.UserId, user.Email });
    }

    [AllowAnonymous]
    [HttpPost("login")]
    public async Task<IActionResult> Login(LoginRequestDto dto)
    {
        var response = await _authService.LoginAsync(dto);
        return Ok(response);
    }

    [Authorize(Roles = "Employee")]
    [HttpPost("change-password")]
    public async Task<IActionResult> ChangePassword(ChangePasswordDto dto)
    {
        // Extract user id from JWT
        var userId = int.Parse(
            User.FindFirstValue(ClaimTypes.NameIdentifier)!);

        await _authService.ChangePasswordAsync(userId, dto);
        return Ok("Password updated");
    }
}

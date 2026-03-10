# 01 - Dependency Injection

## What Is It?

Dependency Injection (DI) is a pattern where objects receive their dependencies from the outside instead of creating them internally. Instead of a class saying "I'll create my own database connection," the framework hands it one. This makes code testable, swappable, and loosely coupled.

## Old Way vs New Way

| Old Way | New Way |
|---------|---------|
| `new UserService()` inside controller | Constructor injection: `UserService` handed to controller automatically |
| Hard-coded database connections | Registered in DI container, resolved at runtime |
| Can't test without a real database | Mock the interface, test in isolation |
| Changing implementation = changing every file that uses it | Change one line in registration, every consumer gets the new version |

## Real Code Example

```csharp
// 1. Define the interface
public interface IUserService
{
    Task<UserDto> GetByIdAsync(int id);
}

// 2. Implement it
public class UserService : IUserService
{
    private readonly AppDbContext _db;

    public UserService(AppDbContext db)  // DB injected here too
    {
        _db = db;
    }

    public async Task<UserDto> GetByIdAsync(int id)
    {
        var user = await _db.Users.FindAsync(id);
        return new UserDto { Id = user.Id, Name = user.FullName };
    }
}

// 3. Register in Program.cs
builder.Services.AddScoped<IUserService, UserService>();

// 4. Use in controller (framework injects it)
public class UsersController : ControllerBase
{
    private readonly IUserService _userService;

    public UsersController(IUserService userService)  // Injected!
    {
        _userService = userService;
    }

    [HttpGet("{id}")]
    public async Task<IActionResult> Get(int id)
        => Ok(await _userService.GetByIdAsync(id));
}
```

## How It Works (Step by Step)

1. **Define an interface** — `IUserService` says WHAT it can do, not HOW
2. **Write the implementation** — `UserService` does the actual work
3. **Register in the DI container** — `AddScoped` tells the framework: "when someone asks for `IUserService`, give them `UserService`"
4. **Accept via constructor** — The controller declares it needs `IUserService`, the framework provides it
5. **Framework resolves the chain** — If `UserService` needs `AppDbContext`, that gets injected too. It's turtles all the way down.

## Common Mistakes

- **Mistake**: Using `new` to create services manually
  **Fix**: Always resolve through DI. If you're writing `new UserService(...)`, you're doing it wrong.

- **Mistake**: Registering everything as `Singleton` for performance
  **Fix**: Use `Scoped` for anything that touches a database. `Singleton` shares one instance across ALL requests — that's a data leak waiting to happen.

- **Mistake**: Injecting too many services into one constructor (5+)
  **Fix**: That class is doing too much. Split it into smaller, focused services.

## Checklist

- [ ] I understand what DI does and why it exists
- [ ] I know the difference between Scoped, Transient, and Singleton
- [ ] I can register a service and inject it into a controller
- [ ] I can mock an injected service in a unit test
- [ ] I could explain DI to a junior developer

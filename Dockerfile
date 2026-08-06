FROM mcr.microsoft.com/dotnet/sdk:8.0 AS build
WORKDIR /src

COPY ["Eventix.API/Eventix.API.csproj", "Eventix.API/"]
COPY ["Core/Eventix.Application/Eventix.Application.csproj", "Core/Eventix.Application/"]
COPY ["Core/Eventix.Domain/Eventix.Domain.csproj", "Core/Eventix.Domain/"]
COPY ["Infrastructure/Eventix.Infrastructure/Eventix.Infrastructure.csproj", "Infrastructure/Eventix.Infrastructure/"]
COPY ["Infrastructure/Eventix.Persistence/Eventix.Persistence.csproj", "Infrastructure/Eventix.Persistence/"]

RUN dotnet restore "Eventix.API/Eventix.API.csproj"

COPY . .

WORKDIR "/src/Eventix.API"

RUN dotnet publish "Eventix.API.csproj" -c Release -o /app/publish

FROM mcr.microsoft.com/dotnet/aspnet:8.0

WORKDIR /app

COPY --from=build /app/publish .

ENV ASPNETCORE_URLS=http://+:8080
ENV ASPNETCORE_ENVIRONMENT=Docker

EXPOSE 8080

ENTRYPOINT ["dotnet","Eventix.API.dll"]
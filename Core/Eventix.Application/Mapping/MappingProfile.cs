

using Eventix.Application.Dtos.OrderItem.Response;

namespace Eventix.Application.Mapping;

public class MappingProfile : Profile
{
    public MappingProfile()
    {
        // Category
        CreateMap<Category, GetCategoryListDto>().ReverseMap();
        CreateMap<Category, GetCategoryDetailDto>().ReverseMap();
        CreateMap<Category, CreateCategoryDto>().ReverseMap();
        CreateMap<Category, UpdateCategoryDto>().ReverseMap();

        // Organizer
        CreateMap<Organizer, GetOrganizerListDto>().ReverseMap();
        CreateMap<Organizer, GetOrganizerDetailDto>().ReverseMap();
        CreateMap<Organizer, CreateOrganizerDto>().ReverseMap();
        CreateMap<Organizer, UpdateOrganizerDto>().ReverseMap();

        // Venue
        CreateMap<Venue, GetVenueListDto>().ReverseMap();
        CreateMap<Venue, GetVenueDetailDto>().ReverseMap();
        CreateMap<Venue, CreateVenueDto>().ReverseMap();
        CreateMap<Venue, UpdateVenueDto>().ReverseMap();

        // Hall
        CreateMap<Hall, GetHallListDto>()
            .ForCtorParam("Venue", opt => opt.MapFrom(x => x.Venue.Name));
        CreateMap<Hall, GetHallDetailDto>()
            .ForCtorParam("VenueId", opt => opt.MapFrom(x => x.VenueId))
            .ForCtorParam("Venue", opt => opt.MapFrom(x => x.Venue.Name));
        CreateMap<Hall, CreateHallDto>().ReverseMap();
        CreateMap<Hall, UpdateHallDto>().ReverseMap();

        // Seat
        CreateMap<Seat, GetSeatListDto>()
          .ForCtorParam(
              "TicketType",
              opt => opt.MapFrom(x => x.TicketType.Name)
          )
          .ForCtorParam(
              "Price",
              opt => opt.MapFrom(x => x.TicketType.Price)
          );
        CreateMap<Seat, CreateSeatDto>().ReverseMap();
        CreateMap<Seat, UpdateSeatDto>().ReverseMap();

        // Event
        CreateMap<Event, GetEventListDto>()
            .ForCtorParam("VenueName",
                opt => opt.MapFrom(x => x.Venue.Name));

        CreateMap<Event, GetEventDetailDto>()
            .ForCtorParam("CategoryId",
                opt => opt.MapFrom(x => x.CategoryId))
            .ForCtorParam("OrganizerId",
                opt => opt.MapFrom(x => x.OrganizerId))
            .ForCtorParam("VenueId",
                opt => opt.MapFrom(x => x.VenueId))
            .ForCtorParam("HallId",
                opt => opt.MapFrom(x => x.HallId))

            .ForCtorParam("Category",
                opt => opt.MapFrom(x => x.Category.Name))
            .ForCtorParam("Organizer",
                opt => opt.MapFrom(x => x.Organizer.CompanyName))
            .ForCtorParam("Venue",
                opt => opt.MapFrom(x => x.Venue.Name))
            .ForCtorParam("Hall",
                opt => opt.MapFrom(x => x.Hall.Name));

        CreateMap<Event, CreateEventDto>().ReverseMap()
            .ForMember(x => x.PosterUrl, opt => opt.Ignore());

        CreateMap<Event, UpdateEventDto>().ReverseMap()
            .ForMember(x => x.PosterUrl, opt => opt.Ignore());

        // EventImage
        CreateMap<EventImage, GetEventImageListDto>().ReverseMap();
        CreateMap<EventImage, GetEventImageDetailDto>().ReverseMap();
        CreateMap<EventImage, CreateEventImageDto>().ReverseMap();
        CreateMap<EventImage, UpdateEventImageDto>().ReverseMap();

        // TicketType
        CreateMap<TicketType, GetTicketTypeListDto>();

        CreateMap<TicketType, GetTicketTypeDetailDto>()
        .ForCtorParam(
            "EventTitle",
            opt => opt.MapFrom(x => x.Event.Name)
        );

        CreateMap<CreateTicketTypeDto, TicketType>();

        CreateMap<UpdateTicketTypeDto, TicketType>();

        // Ticket
        CreateMap<Ticket, GetTicketListDto>().ReverseMap();
        CreateMap<Ticket, GetTicketDetailDto>().ReverseMap();
        CreateMap<Ticket, UpdateTicketDto>().ReverseMap();

        // Order
        CreateMap<Order, GetOrderListDto>();

        CreateMap<Order, GetOrderDetailDto>();

        CreateMap<Order, CreateOrderDto>().ReverseMap();

        CreateMap<OrderItem, GetOrderItemDto>()
       .ForCtorParam("SeatId",
           opt => opt.MapFrom(x => x.SeatId))
       .ForCtorParam("SeatNumber",
           opt => opt.MapFrom(x => $"{x.Seat.Row}-{x.Seat.Number}"))
       .ForCtorParam("EventName",
           opt => opt.MapFrom(x => x.Seat.TicketType.Event.Name))
       .ForCtorParam("TicketType",
           opt => opt.MapFrom(x => x.Seat.TicketType.Name))
       .ForCtorParam("Price",
           opt => opt.MapFrom(x => x.Price));
        CreateMap<OrderItem, CreateOrderItemDto>().ReverseMap();

        // Payment
        CreateMap<Payment, GetPaymentListDto>().ReverseMap();
        CreateMap<Payment, GetPaymentDetailDto>().ReverseMap();

        // Favorite
        CreateMap<Favorite, GetFavoriteListDto>().ReverseMap();
        CreateMap<Favorite, CreateFavoriteDto>().ReverseMap();

        // Review
        CreateMap<Review, GetReviewListDto>()
            .ForCtorParam("UserName",
                opt => opt.MapFrom(src => src.User.UserName));

        CreateMap<Review, GetReviewDetailDto>()
            .ForCtorParam("UserName",
                opt => opt.MapFrom(src => src.User.UserName));

        CreateMap<CreateReviewDto, Review>();

        CreateMap<UpdateReviewDto, Review>();

        // Notification
        CreateMap<Notification, GetNotificationListDto>().ReverseMap();
        CreateMap<Notification, GetNotificationDetailDto>().ReverseMap();
    }
}
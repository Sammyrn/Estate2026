import listings from "./listings.json";

export const propertyLocations = [
    ...new Set(listings.flatMap((item) => item.location)),
  ];

export const propertyStatuses = ["All", "For Sale", "For Rent"];

export const propertyTypes = ["All", "House", "Apartment", "Land"];
// export const propertyTypes = [...New Set(listings.flatMap((item) => item.propertyType))];
export interface ProductFormData {
    // Main Details (Sender)
    firstName: string;
    lastName: string;
    contactPerson: string;
    contactNumber: string;
    email: string;
    latitude: number | null;
    longitude: number | null;
    province: string;
    city: string;
    district: string;
    street: string;
    addressNote: string;

    // Receiver Details (Details 2)
    receiverFirstName: string;
    receiverLastName: string;
    receiverContactPerson: string;
    receiverContactNumber: string;
    receiverLatitude: number | null;
    receiverLongitude: number | null;
    receiverProvince: string;
    receiverCity: string;
    receiverDistrict: string;
    receiverStreet: string;
    receiverAddressNote: string;

    // Sub Details (Product)
    productName: string;
    productType: string;
    quantity: string;
    height: string;
    width: string;
    length: string;
    weight: string;
    totalValue: string;
    description: string;

    // Extra fields from image
    number: string;
}

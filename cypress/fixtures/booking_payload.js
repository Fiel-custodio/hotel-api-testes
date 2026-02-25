
export const payloadValido = {
    "firstname": "John",
    "lastname": "Doe",
    "totalprice": 150,
    "depositpaid": true,
    "bookingdates": {
        "checkin": "2024-01-01",
        "checkout": "2024-01-10"
  },
  "additionalneeds": "Breakfast"
}


export const payloadInvalido = {
    "firstname": "John",
    "lastname": "",
    "totalprice": 150,
    "depositpaid": true,
    "bookingdates": {
        "checkin": "2024-01-01",
        "checkout": "2024-01-10"
  },
  "additionalneeds": "Breakfast"
}

export const payloadTipoIncorreto = {
      firstname: "Rafael",
      lastname: "Dias",
      totalprice: 500,
      depositpaid: "true", // tipo incorreto proposital
      bookingdates: {
        checkin: "2025-02-20",
        checkout: "2025-02-25"
      }
    }
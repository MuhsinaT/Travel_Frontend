import axios from "axios";

const BASE_URL=process.env.NEXT_PUBLIC_API_URL

export const getAllTrip=async()=>{
    try {
        const res=await axios.get(`${BASE_URL}/trips`);
        return res
        
    } catch (error:any) {
        console.log(error)
        
    }
}

export const getTripById = async (id: any) => {
  try {
    const res = await axios.get(`${BASE_URL}/trips/${id}`);
    return res;
  } catch (error: any) {
    console.log(error);
    throw error;
  }
};

export const searchTrips = async (filters: any) => {
  const res =await axios.get(`${BASE_URL}/trips/search`, {
    params: filters, // ✅ query params handled here
  });
  return res
};

export const deleteTrip = async (id: string) => {
  return axios.delete(`${BASE_URL}/trips/${id}`, {
    headers: {
      Authorization: `Bearer ${localStorage.getItem("token")}`,
    },
  });
};

export const createTrip = async (data: FormData) => {
  return axios.post(`${BASE_URL}/trips`, data, {
    headers: {
      Authorization: `Bearer ${localStorage.getItem("token")}`,
      "Content-Type": "multipart/form-data",
    },
  });
};

export const updateTrip = async (id: string, data: FormData) => {
  return axios.patch(`${BASE_URL}/trips/${id}`, data, {
    headers: {
      Authorization: `Bearer ${localStorage.getItem("token")}`,
      "Content-Type": "multipart/form-data",
    },
  });
};


export const toggleSaveTrip = (tripId: string) =>
  axios.post(
    `${BASE_URL}/users/save-trip`,
    { tripId },
    {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    }
  );

export const getSavedTrips = () =>
  axios.get(`${BASE_URL}/users/saved-trips`, {
    headers: {
      Authorization: `Bearer ${localStorage.getItem("token")}`,
    },
  });

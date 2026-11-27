import React from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";

const TanstackApiFetch = () => {
  const queryClient = useQueryClient();

  // Fetching users data
  const {
    data: usersData,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["users"],
    queryFn: async () => {
      const response = await axios.get(
        "https://jsonplaceholder.typicode.com/users",
      );
      return response.data;
    },
  });

  // Mutation to delete a user
  const deleteUserMutation = useMutation({
    mutationFn: async (userId) => {
      await axios.delete(
        `https://jsonplaceholder.typicode.com/users/${userId}`,
      );
    },
    onSuccess: () => {
      // Invalidate and refetch the users data after a successful deletion
      queryClient.invalidateQueries(["users"]);
    },
  });

  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (isError) {
    return <div>An error has occurred: {error.message}</div>;
  }

  return (
    <div>
      <h3 className="mb-5 fw-semibold">Home page</h3>
      <div className="row">
        {usersData && usersData.length > 0 ? (
          usersData.map((user) => (
            <div
              className="col-lg-3 col-sm-6 col-md-4 col-12 mb-3"
              key={user.id}
            >
              <div className="border p-2">
                <h4>{user.name}</h4>
                <p>{user.phone}</p>
                <p>{user.website}</p>
                <button
                  className="btn btn-danger mt-2"
                  onClick={() => deleteUserMutation.mutate(user.id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))
        ) : (
          <div>No Data Found</div>
        )}
      </div>
    </div>
  );
};

export default TanstackApiFetch;

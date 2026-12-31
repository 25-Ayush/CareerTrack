// Save JWT token and user details after login
export const saveAuth = (authResponse) => {
    localStorage.setItem("token" , authResponse.token);
    localStorage.setItem(
        "user",
        JSON.stringify({
            userId: authResponse.userId,
            fullName: authResponse.fullName,
            email:authResponse.email,
        })
    );
};

//Get saved JWT token
export const getToken = () => {
    return localStorage.getItem("token");
};

// Get saved user details
export const  getUser = () => {
    const user = localStorage.getItem("user");
    return user ? JSON.parse(user) : null;
};

// Check if a user is currently loggen in
export const isLoggedIn = () => {
    return Boolean(getToken());
}

// Clear login data on logout
export const clearAuth = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
}
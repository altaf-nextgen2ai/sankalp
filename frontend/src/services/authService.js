import axiosInstance from "../utils/axiosInstance";
class AuthService {
  handleResponse(response) { return response.data; }
  handleError(error) { throw error; }
  async login(credentials) {
    try {
      const response = await axiosInstance.post("/user/login", credentials);
      const data = this.handleResponse(response);
      if (data.success && data.accessToken) localStorage.setItem("accessToken", data.accessToken);
      if (data.success && data.refreshToken) localStorage.setItem("refreshToken", data.refreshToken);
      return data;
    } catch (error) { this.handleError(error); }
  }
  async logout() {
    try {
      const response = await axiosInstance.post("/user/logout");
      localStorage.removeItem("accessToken");
      localStorage.removeItem("refreshToken");
      localStorage.removeItem("user");
      return this.handleResponse(response);
    } catch (error) {
      localStorage.removeItem("accessToken");
      localStorage.removeItem("refreshToken");
      localStorage.removeItem("user");
      this.handleError(error);
    }
  }
  async getCurrentUser() {
    try {
      const response = await axiosInstance.get("/user/me");
      return this.handleResponse(response);
    } catch (error) { this.handleError(error); }
  }
  async register(userData) {
    try {
      const response = await axiosInstance.post("/user/register", userData);
      return this.handleResponse(response);
    } catch (error) { this.handleError(error); }
  }
  async generateResetToken(email) {
    try {
      const response = await axiosInstance.post("/user/generate-reset-token", { email });
      return this.handleResponse(response);
    } catch (error) { this.handleError(error); }
  }
  async resetPassword(resetData) {
    try {
      const response = await axiosInstance.post("/user/new-password", resetData);
      return this.handleResponse(response);
    } catch (error) { this.handleError(error); }
  }
  async getAllUsers(params) {
    try {
      const response = await axiosInstance.get("/user/all-users", { params });
      return this.handleResponse(response);
    } catch (error) { this.handleError(error); }
  }
  async updateProfile(updateData) {
    try {
      const response = await axiosInstance.patch("/user/edit-profile", updateData);
      return this.handleResponse(response);
    } catch (error) { this.handleError(error); }
  }
  async changePassword(passwordData) {
    try {
      const response = await axiosInstance.patch("/user/change-password", passwordData);
      return this.handleResponse(response);
    } catch (error) { this.handleError(error); }
  }
  async blockUnblockUser(userId, action) {
    try {
      const response = await axiosInstance.patch("/user/block-unblock/" + userId, { action });
      return this.handleResponse(response);
    } catch (error) { this.handleError(error); }
  }
  isAuthenticated() { return !!localStorage.getItem("accessToken"); }
}
const authService = new AuthService();
export default authService;

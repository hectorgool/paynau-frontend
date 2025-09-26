import apiClient from './apiClient';
import { 
  Order, 
  CreateOrderRequest, 
  OrderSearchParams,
  DateRangeParams,
  ApiResponse,
  PaginatedResponse 
} from '@/types/api';

class OrderService {
  private readonly basePath = '/api/v1/orders';

  // Get all orders
  async getOrders(): Promise<ApiResponse<Order[]>> {
    return apiClient.get<Order[]>(this.basePath);
  }

  // Get paginated orders
  async getPaginatedOrders(params?: OrderSearchParams): Promise<ApiResponse<PaginatedResponse<Order>>> {
    const queryParams = new URLSearchParams();
    
    if (params?.page) queryParams.append('page', params.page.toString());
    if (params?.limit) queryParams.append('limit', params.limit.toString());
    if (params?.productId) queryParams.append('productId', params.productId);
    if (params?.status) queryParams.append('status', params.status);
    if (params?.startDate) queryParams.append('startDate', params.startDate);
    if (params?.endDate) queryParams.append('endDate', params.endDate);

    const url = queryParams.toString() ? `${this.basePath}?${queryParams.toString()}` : this.basePath;
    return apiClient.get<PaginatedResponse<Order>>(url);
  }

  // Get order by ID
  async getOrderById(id: string): Promise<ApiResponse<Order>> {
    return apiClient.get<Order>(`${this.basePath}/${id}`);
  }

  // Create new order
  async createOrder(orderData: CreateOrderRequest): Promise<ApiResponse<Order>> {
    return apiClient.post<Order>(this.basePath, orderData);
  }

  // Delete order
  async deleteOrder(id: string): Promise<ApiResponse<void>> {
    return apiClient.delete<void>(`${this.basePath}/${id}`);
  }

  // Get orders by product ID
  async getOrdersByProduct(productId: string): Promise<ApiResponse<Order[]>> {
    return apiClient.get<Order[]>(`${this.basePath}/product/${productId}`);
  }

  // Get orders by date range
  async getOrdersByDateRange(params: DateRangeParams): Promise<ApiResponse<Order[]>> {
    const queryParams = new URLSearchParams();
    
    queryParams.append('startDate', params.startDate);
    queryParams.append('endDate', params.endDate);
    if (params.page) queryParams.append('page', params.page.toString());
    if (params.limit) queryParams.append('limit', params.limit.toString());

    return apiClient.get<Order[]>(`${this.basePath}/date-range?${queryParams.toString()}`);
  }
}

// Create and export a singleton instance
const orderService = new OrderService();
export default orderService;

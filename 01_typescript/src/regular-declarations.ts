
// 1. Regular interface declaration
interface UserProfile {
  id: number;
  username: string;
  preferences: {
      theme: 'light' | 'dark';
      language: string;
  };
}

// 2. Regular class declaration
class UserService {
  private users: UserProfile[] = [];
  
  constructor(private apiUrl: string) {
      // apiUrl is used for future API calls
  }
  
  async getUser(id: number): Promise<UserProfile | null> {
      // Implementation would go here
      console.log(`Fetching user ${id} from ${this.apiUrl}`);
      return this.users.find(user => user.id === id) || null;
  }
  
  async createUser(userData: Omit<UserProfile, 'id'>): Promise<UserProfile> {
      const newUser: UserProfile = {
          id: Date.now(), // Simple ID generation
          ...userData
      };
      this.users.push(newUser);
      return newUser;
  }
}

// 3. Regular function declaration
function calculateTotal(items: { price: number; quantity: number }[]): number {
  return items.reduce((total, item) => total + (item.price * item.quantity), 0);
}

export { UserService, UserProfile, calculateTotal };
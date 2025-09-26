import jwt from 'jsonwebtoken';

interface TokenData {
  token: string;
  expiresAt: number;
}

class JWTManager {
  private static instance: JWTManager;
  private currentToken: TokenData | null = null;
  private readonly SECRET_KEY = 'paynau-frontend-secret-key'; // In production, this should be from env
  private readonly TOKEN_EXPIRY_MINUTES = 5;

  private constructor() {}

  public static getInstance(): JWTManager {
    if (!JWTManager.instance) {
      JWTManager.instance = new JWTManager();
    }
    return JWTManager.instance;
  }

  /**
   * Generate a new JWT token with 5-minute expiration
   */
  private generateToken(): string {
    const payload = {
      sub: 'paynau-frontend-user',
      iat: Math.floor(Date.now() / 1000),
      exp: Math.floor(Date.now() / 1000) + (this.TOKEN_EXPIRY_MINUTES * 60),
      iss: 'paynau-frontend',
      aud: 'paynau-backend',
      // Add some random data to make each token unique
      jti: Math.random().toString(36).substring(2, 15),
    };

    return jwt.sign(payload, this.SECRET_KEY, {
      algorithm: 'HS256',
    });
  }

  /**
   * Check if the current token is expired or about to expire (within 30 seconds)
   */
  private isTokenExpired(): boolean {
    if (!this.currentToken) {
      return true;
    }

    const now = Date.now();
    const bufferTime = 30 * 1000; // 30 seconds buffer
    return now >= (this.currentToken.expiresAt - bufferTime);
  }

  /**
   * Get a valid JWT token, generating a new one if needed
   */
  public getValidToken(): string {
    if (this.isTokenExpired()) {
      console.log('Generating new JWT token...');
      const token = this.generateToken();
      this.currentToken = {
        token,
        expiresAt: Date.now() + (this.TOKEN_EXPIRY_MINUTES * 60 * 1000),
      };
    }

    return this.currentToken!.token;
  }

  /**
   * Force refresh the token
   */
  public refreshToken(): string {
    console.log('Force refreshing JWT token...');
    const token = this.generateToken();
    this.currentToken = {
      token,
      expiresAt: Date.now() + (this.TOKEN_EXPIRY_MINUTES * 60 * 1000),
    };
    return token;
  }

  /**
   * Clear the current token
   */
  public clearToken(): void {
    this.currentToken = null;
  }

  /**
   * Get token expiration info for debugging
   */
  public getTokenInfo(): { hasToken: boolean; expiresAt?: Date; isExpired?: boolean } {
    if (!this.currentToken) {
      return { hasToken: false };
    }

    return {
      hasToken: true,
      expiresAt: new Date(this.currentToken.expiresAt),
      isExpired: this.isTokenExpired(),
    };
  }

  /**
   * Decode token payload for debugging (without verification)
   */
  public decodeToken(token?: string): any {
    const tokenToUse = token || this.currentToken?.token;
    if (!tokenToUse) {
      return null;
    }

    try {
      return jwt.decode(tokenToUse);
    } catch (error) {
      console.error('Error decoding token:', error);
      return null;
    }
  }
}

// Export singleton instance
export const jwtManager = JWTManager.getInstance();
export default jwtManager;

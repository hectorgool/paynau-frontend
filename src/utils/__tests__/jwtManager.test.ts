import jwtManager from '../jwtManager'
import jwt from 'jsonwebtoken'

// Mock jsonwebtoken
jest.mock('jsonwebtoken', () => ({
  sign: jest.fn().mockReturnValue('mock.jwt.token'),
  decode: jest.fn().mockReturnValue({}),
}))

const mockJwt = jwt as jest.Mocked<typeof jwt>

describe('JWTManager', () => {
  beforeEach(() => {
    jest.clearAllMocks()
    // Clear any existing token
    jwtManager.clearToken()
  })

  it('should generate a valid token when requested', () => {
    const mockToken = 'mock.jwt.token'
    mockJwt.sign.mockReturnValue(mockToken)

    const token = jwtManager.getValidToken()

    expect(mockJwt.sign).toHaveBeenCalledWith(
      expect.objectContaining({
        sub: 'paynau-frontend-user',
        iss: 'paynau-frontend',
        aud: 'paynau-backend',
        iat: expect.any(Number),
        exp: expect.any(Number),
        jti: expect.any(String),
      }),
      'paynau-frontend-secret-key',
      { algorithm: 'HS256' }
    )

    expect(token).toBe(mockToken)
  })

  it('should return the same token if not expired', () => {
    const mockToken = 'mock.jwt.token'
    mockJwt.sign.mockReturnValue(mockToken)

    const token1 = jwtManager.getValidToken()
    const token2 = jwtManager.getValidToken()

    expect(token1).toBe(token2)
    expect(mockJwt.sign).toHaveBeenCalledTimes(1)
  })

  it('should refresh token when forced', () => {
    const mockToken1 = 'mock.jwt.token1'
    const mockToken2 = 'mock.jwt.token2'
    
    mockJwt.sign
      .mockReturnValueOnce(mockToken1)
      .mockReturnValueOnce(mockToken2)

    const token1 = jwtManager.getValidToken()
    const token2 = jwtManager.refreshToken()

    expect(token1).toBe(mockToken1)
    expect(token2).toBe(mockToken2)
    expect(mockJwt.sign).toHaveBeenCalledTimes(2)
  })

  it('should provide token info', () => {
    const mockToken = 'mock.jwt.token'
    mockJwt.sign.mockReturnValue(mockToken)

    jwtManager.getValidToken()
    const info = jwtManager.getTokenInfo()

    expect(info.hasToken).toBe(true)
    expect(info.expiresAt).toBeInstanceOf(Date)
    expect(info.isExpired).toBe(false)
  })

  it('should clear token', () => {
    const mockToken = 'mock.jwt.token'
    mockJwt.sign.mockReturnValue(mockToken)

    jwtManager.getValidToken()
    jwtManager.clearToken()
    
    const info = jwtManager.getTokenInfo()
    expect(info.hasToken).toBe(false)
  })

  it('should decode token payload', () => {
    const mockPayload = { sub: 'test', iat: 123456789 }
    mockJwt.decode.mockReturnValue(mockPayload)

    const payload = jwtManager.decodeToken('test.token')

    expect(mockJwt.decode).toHaveBeenCalledWith('test.token')
    expect(payload).toBe(mockPayload)
  })
})

import request from 'supertest';
import mongoose from 'mongoose';
import app from '../server';
import { User } from '../models/User';
import { Sweet } from '../models/Sweet';

describe('Inventory Management API', () => {
  let userToken: string;
  let adminToken: string;
  let sweetId: string;

  beforeAll(async () => {
    const mongoUri = process.env.MONGODB_URI || 'mongodb://localhost:27017/sweet-shop-test';
    await mongoose.connect(mongoUri);
  });

  afterAll(async () => {
    await User.deleteMany({});
    await Sweet.deleteMany({});
    await mongoose.connection.close();
  });

  beforeEach(async () => {
    await Sweet.deleteMany({});

    // Create regular user
    const userResponse = await request(app)
      .post('/api/auth/register')
      .send({
        email: 'user@example.com',
        password: 'password123',
      });
    userToken = userResponse.body.token;

    // Create admin user
    const adminResponse = await request(app)
      .post('/api/auth/register')
      .send({
        email: 'admin@example.com',
        password: 'password123',
        role: 'admin',
      });
    adminToken = adminResponse.body.token;

    // Create a sweet
    const sweet = await Sweet.create({
      name: 'Chocolate Bar',
      category: 'Chocolate',
      price: 2.50,
      quantity: 100,
    });
    sweetId = sweet._id.toString();
  });

  describe('POST /api/sweets/:id/purchase', () => {
    it('should purchase a sweet and decrease quantity', async () => {
      const response = await request(app)
        .post(`/api/sweets/${sweetId}/purchase`)
        .set('Authorization', `Bearer ${userToken}`)
        .send({
          quantity: 5,
        });

      expect(response.status).toBe(200);
      expect(response.body.sweet.quantity).toBe(95);

      const updatedSweet = await Sweet.findById(sweetId);
      expect(updatedSweet?.quantity).toBe(95);
    });

    it('should not allow purchase if insufficient stock', async () => {
      const response = await request(app)
        .post(`/api/sweets/${sweetId}/purchase`)
        .set('Authorization', `Bearer ${userToken}`)
        .send({
          quantity: 150,
        });

      expect(response.status).toBe(400);
      expect(response.body.message).toBe('Insufficient stock');

      const sweet = await Sweet.findById(sweetId);
      expect(sweet?.quantity).toBe(100);
    });

    it('should validate quantity', async () => {
      const response = await request(app)
        .post(`/api/sweets/${sweetId}/purchase`)
        .set('Authorization', `Bearer ${userToken}`)
        .send({
          quantity: 0,
        });

      expect(response.status).toBe(400);
    });

    it('should return 404 for non-existent sweet', async () => {
      const fakeId = new mongoose.Types.ObjectId().toString();
      const response = await request(app)
        .post(`/api/sweets/${fakeId}/purchase`)
        .set('Authorization', `Bearer ${userToken}`)
        .send({
          quantity: 5,
        });

      expect(response.status).toBe(404);
    });

    it('should require authentication', async () => {
      const response = await request(app)
        .post(`/api/sweets/${sweetId}/purchase`)
        .send({
          quantity: 5,
        });

      expect(response.status).toBe(401);
    });
  });

  describe('POST /api/sweets/:id/restock', () => {
    it('should restock a sweet and increase quantity (admin only)', async () => {
      const response = await request(app)
        .post(`/api/sweets/${sweetId}/restock`)
        .set('Authorization', `Bearer ${adminToken}`)
        .send({
          quantity: 50,
        });

      expect(response.status).toBe(200);
      expect(response.body.sweet.quantity).toBe(150);

      const updatedSweet = await Sweet.findById(sweetId);
      expect(updatedSweet?.quantity).toBe(150);
    });

    it('should not allow regular users to restock', async () => {
      const response = await request(app)
        .post(`/api/sweets/${sweetId}/restock`)
        .set('Authorization', `Bearer ${userToken}`)
        .send({
          quantity: 50,
        });

      expect(response.status).toBe(403);
    });

    it('should validate quantity', async () => {
      const response = await request(app)
        .post(`/api/sweets/${sweetId}/restock`)
        .set('Authorization', `Bearer ${adminToken}`)
        .send({
          quantity: 0,
        });

      expect(response.status).toBe(400);
    });

    it('should return 404 for non-existent sweet', async () => {
      const fakeId = new mongoose.Types.ObjectId().toString();
      const response = await request(app)
        .post(`/api/sweets/${fakeId}/restock`)
        .set('Authorization', `Bearer ${adminToken}`)
        .send({
          quantity: 50,
        });

      expect(response.status).toBe(404);
    });
  });
});


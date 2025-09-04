import { Obstacle } from '@/models/Obstacle';
import AsyncStorage from '@react-native-async-storage/async-storage';

const OBSTACLES_KEY = 'obstacles';

export class StorageService {
  static async saveObstacles(obstacles: Obstacle[]): Promise<void> {
    try {
      const jsonValue = JSON.stringify(obstacles);
      await AsyncStorage.setItem(OBSTACLES_KEY, jsonValue);
    } catch (error) {
      console.error('Erreur lors de la sauvegarde des obstacles:', error);
      throw error;
    }
  }

  static async loadObstacles(): Promise<Obstacle[]> {
    try {
      const jsonValue = await AsyncStorage.getItem(OBSTACLES_KEY);
      if (jsonValue !== null) {
        const obstacles = JSON.parse(jsonValue);
        return obstacles.map((obstacle: any) => ({
          ...obstacle,
          createdAt: new Date(obstacle.createdAt)
        }));
      }
      return [];
    } catch (error) {
      console.error('Erreur lors du chargement des obstacles:', error);
      return [];
    }
  }

  static async addObstacle(obstacle: Obstacle): Promise<void> {
    try {
      const obstacles = await this.loadObstacles();
      obstacles.push(obstacle);
      await this.saveObstacles(obstacles);
    } catch (error) {
      console.error('Erreur lors de l\'ajout de l\'obstacle:', error);
      throw error;
    }
  }

  static async removeObstacle(id: string): Promise<void> {
    try {
      const obstacles = await this.loadObstacles();
      const filteredObstacles = obstacles.filter(obstacle => obstacle.id !== id);
      await this.saveObstacles(filteredObstacles);
    } catch (error) {
      console.error('Erreur lors de la suppression de l\'obstacle:', error);
      throw error;
    }
  }

  static async updateObstacle(updatedObstacle: Obstacle): Promise<void> {
    try {
      const obstacles = await this.loadObstacles();
      const index = obstacles.findIndex(obstacle => obstacle.id === updatedObstacle.id);
      if (index !== -1) {
        obstacles[index] = updatedObstacle;
        await this.saveObstacles(obstacles);
      }
    } catch (error) {
      console.error('Erreur lors de la mise à jour de l\'obstacle:', error);
      throw error;
    }
  }
}

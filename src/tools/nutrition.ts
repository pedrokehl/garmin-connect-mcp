import { z } from 'zod';
import { seg } from '../garmin/client.js';
import { GarminApiError } from '../garmin/errors.js';
import { customTool, jsonResult } from './define.js';
import { date, integer } from './schemas.js';

export const getNutritionLog = customTool({
  name: 'garmin_get_nutrition_log',
  title: 'Get nutrition / food log (one day)',
  endpoint: 'GET /nutrition-service/food/logs/{date}',
  description:
    "Get the user's food log for one day from Garmin Connect nutrition tracking: daily nutrition goals, totals of calories and nutrients consumed " +
    '(protein, carbs, fat, fiber…), logged foods with serving sizes, and meal-by-meal details (breakfast, lunch, dinner, snacks). ' +
    'Requires a Garmin Connect+ subscription and logged food entries in Garmin Connect.',
  inputSchema: z.object({
    date: date('The day to fetch.'),
    includeGoals: z.boolean().optional().describe('Include nutrition goals. Default true.'),
    includeNutrition: z.boolean().optional().describe('Include nutrient totals. Default true.'),
    includeMedia: z.boolean().optional().describe('Include food images. Default true; set false to keep the response smaller.'),
    mealId: integer().optional().describe('Only return one meal (breakfast, lunch, dinner or snacks) by its numeric meal ID, as seen in mealDetails.'),
  }),
  run: async ({ date, ...query }, ctx) => {
    try {
      return jsonResult(await ctx.client.getJson(`/nutrition-service/food/logs/${seg(date)}`, query));
    } catch (error) {
      // Garmin answers 500 with an empty `{}` body when nutrition tracking (Connect+) is not enabled/used on an account.
      if (error instanceof GarminApiError && error.status === 500 && error.responseText.trim() === '{}') {
        return jsonResult({ noData: true });
      }
      throw error;
    }
  },
});

export const nutritionTools = [getNutritionLog];

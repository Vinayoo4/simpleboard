import { JSONStorage } from '../storage';
import { HashtagDictionary } from '@shared/types';
import { v4 as uuidv4 } from 'uuid';

const dictionaryStorage = new JSONStorage<HashtagDictionary & { id: string }>('dictionaries');

export async function seedDictionaries() {
  const existing = await dictionaryStorage.readAll();
  if (existing.length > 0) {
    return; // Already seeded
  }

  const devDict: HashtagDictionary & { id: string } = {
    id: uuidv4(),
    topic: 'dev',
    keywords: {
      'react': ['#reactjs', '#frontend', '#javascript', '#webdev'],
      'vue': ['#vuejs', '#frontend', '#javascript', '#webdev'],
      'node': ['#nodejs', '#backend', '#javascript', '#server'],
      'api': ['#api', '#backend', '#developer', '#coding'],
      'bug': ['#debugging', '#codinglife', '#developer', '#programming'],
      'code': ['#coding', '#developer', '#programming', '#tech']
    }
  };

  const startupDict: HashtagDictionary & { id: string } = {
    id: uuidv4(),
    topic: 'startup',
    keywords: {
      'founder': ['#startup', '#founder', '#entrepreneur', '#business'],
      'funding': ['#vc', '#funding', '#startup', '#investment'],
      'mvp': ['#mvp', '#buildinpublic', '#startup', '#product'],
      'launch': ['#launch', '#producthunt', '#startup', '#growth']
    }
  };

  const designDict: HashtagDictionary & { id: string } = {
    id: uuidv4(),
    topic: 'design',
    keywords: {
      'ui': ['#ui', '#uidesign', '#userinterface', '#design'],
      'ux': ['#ux', '#uxdesign', '#userexperience', '#design'],
      'figma': ['#figma', '#design', '#ui', '#ux'],
      'color': ['#colortheory', '#design', '#art', '#creative']
    }
  };

  const lifestyleDict: HashtagDictionary & { id: string } = {
    id: uuidv4(),
    topic: 'lifestyle',
    keywords: {
      'coffee': ['#coffee', '#coffeelover', '#morning', '#cafe'],
      'travel': ['#travel', '#wanderlust', '#vacation', '#explore'],
      'workout': ['#fitness', '#gym', '#workout', '#health'],
      'food': ['#foodie', '#foodporn', '#delicious', '#yummy']
    }
  };

  await dictionaryStorage.writeAll([devDict, startupDict, designDict, lifestyleDict]);
  console.log('Dictionaries seeded');
}

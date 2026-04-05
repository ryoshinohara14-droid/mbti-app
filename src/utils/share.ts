import { Share } from 'react-native';

export const shareResult = async (type: string, title: string) => {
  try {
    const message = `私は「${type}（${title}）」でした。
あなたも16タイプ診断をやってみて！
http://localhost:8081`;

    await Share.share({
      message,
    });
  } catch (error) {
    console.error(error);
  }
};
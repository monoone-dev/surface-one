import { useLocalePath } from "#imports";

export const useSitePath = () => {
  const localePath = useLocalePath();

  return (path: string) => localePath({ path });
};

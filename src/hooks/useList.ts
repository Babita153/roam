export const useList = (data: any, updateData: any) => {

  const handleToggle = ( categoryKey: 'trips' | 'interests', item: string) => {
    const currentList = data[categoryKey] || [];

    const updatedList = currentList.includes(item)
      ? currentList.filter((i: string) => i !== item)
      : [...currentList, item];

    updateData(categoryKey, updatedList);
  };

  return { handleToggle };
};
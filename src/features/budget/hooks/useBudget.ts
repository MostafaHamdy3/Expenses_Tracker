import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import { fetchBudget, saveBudget } from '../api/budget';

export const budgetKeys = {
  all: ['budget'] as const,
};

export const useBudget = () =>
  useQuery({
    queryKey: budgetKeys.all,
    queryFn: fetchBudget,
  });

export const useSaveBudget = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: saveBudget,
    onSuccess: (budget) => queryClient.setQueryData(budgetKeys.all, budget),
  });
};

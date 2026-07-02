type Case = {
  id: string;
  name: string;
  data: any;
};

let cases: Case[] = [];

export function getCases() {
  return cases;
}

export function saveCases(newCases: Case[]) {
  cases = newCases;
}

export function updateCase(id: string, data: any) {
  cases = cases.map((c) =>
    c.id === id ? { ...c, data } : c
  );
}
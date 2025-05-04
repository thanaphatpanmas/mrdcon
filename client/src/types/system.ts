export interface Plans {
  trial: {
    maxProjects: number;
    pricePerMonth: number;
    durationDays: number;
  };
  basic: {
    maxProjects: number;
    pricePerMonth: number;
    durationDays: number;
  };
  pro: {
    maxProjects: number;
    pricePerMonth: number;
    durationDays: number;
  };
  enterprise: {
    maxProjects: number;
    pricePerMonth: number;
    durationDays: number;
  };
}

export interface System {
  plans: Plans;
}

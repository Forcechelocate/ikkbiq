// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
type ValidationErrors = { text: string; href: string };

type FieldError = {
  text: string;
  order?: string;
};

export type ValidationErrorsObject = Record<string, FieldError>;

export type NewAccessCodeViewModel = {
  attemptsLeft?: number;
  requestNewCodeUrl: string;
  isSupportInfo: boolean;
  isAccessCodeLink: boolean;
  errors?: { errorSummary: ValidationErrors[]; fieldErrors: ValidationErrorsObject } | null;
  validationErrors?: ValidationErrorsObject | null;
  email?: string;
  sixDigitAccessCode?: string;
  accessCodeError?: FieldError | null;
};

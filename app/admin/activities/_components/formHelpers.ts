import { CandidateForm, OptionFormData } from "./types";

let formIdCounter = 0;
function nextFormId(prefix: string): string {
  formIdCounter += 1;
  return `${prefix}-${formIdCounter}`;
}

/**
 * Creates an empty candidate form object
 */
export const createEmptyCandidate = (): CandidateForm => ({
  _formId: nextFormId("candidate"),
  name: "",
  department: "",
  college: "",
  avatar_url: "",
  description: "",
  experiences: "",
  opinions: "",
});

/**
 * Creates an empty option form object with empty candidates
 */
export const createEmptyOption = (): OptionFormData => ({
  _formId: nextFormId("option"),
  label: "",
  candidate: createEmptyCandidate(),
  vice: [],
});

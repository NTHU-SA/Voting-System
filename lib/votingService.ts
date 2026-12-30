import { Activity } from "@/lib/models/Activity";
import { Option } from "@/lib/models/Option";
import { Vote } from "@/lib/models/Vote";
import { IChoiceAll } from "@/types";
import { isValidObjectId, isValidRemark } from "@/lib/validation";
import { API_CONSTANTS } from "@/lib/constants";
import { v4 as uuidv4 } from "uuid";
import { Document, Types } from "mongoose";

interface VoteValidationResult {
  valid: boolean;
  error?: string;
  statusCode?: number;
}

interface CreateVoteParams {
  activity_id: string;
  rule: "choose_all" | "choose_one";
  choose_all?: IChoiceAll[];
  choose_one?: string;
  student_id: string;
}

interface ActivityDocument extends Document {
  _id: Types.ObjectId;
  rule: string;
  users: string[];
  open_from: Date;
  open_to: Date;
}

/**
 * Validates vote remarks for choose_all rule
 */
export function validateVoteRemarks(
  choose_all: IChoiceAll[],
): VoteValidationResult {
  const allValid = choose_all.every((choice) => isValidRemark(choice.remark));

  if (!allValid) {
    return {
      valid: false,
      error: API_CONSTANTS.ERRORS.INVALID_REMARK,
      statusCode: 400,
    };
  }

  return { valid: true };
}

/**
 * Validates that all options belong to the activity
 */
export async function validateOptions(
  activity_id: string,
  optionIds: string[],
): Promise<VoteValidationResult> {
  if (optionIds.length === 0) {
    return {
      valid: false,
      error: API_CONSTANTS.ERRORS.INVALID_OPTIONS,
      statusCode: 400,
    };
  }

  if (!optionIds.every((id) => isValidObjectId(id))) {
    return {
      valid: false,
      error: API_CONSTANTS.ERRORS.INVALID_OBJECT_ID,
      statusCode: 400,
    };
  }

  const options = await Option.find({
    _id: { $in: optionIds },
    activity_id,
  });

  if (options.length !== optionIds.length) {
    return {
      valid: false,
      error: API_CONSTANTS.ERRORS.INVALID_OPTIONS,
      statusCode: 400,
    };
  }

  return { valid: true };
}

/**
 * Validates user's eligibility to vote
 */
export async function validateVotingEligibility(
  activity: ActivityDocument,
  student_id: string,
): Promise<VoteValidationResult> {
  // Check if user already voted
  if (activity.users.includes(student_id)) {
    return {
      valid: false,
      error: API_CONSTANTS.ERRORS.VOTE_ALREADY_VOTED,
      statusCode: 400,
    };
  }

  // Check activity time window
  const now = new Date();
  if (now < activity.open_from) {
    return {
      valid: false,
      error: API_CONSTANTS.ERRORS.VOTE_NOT_STARTED,
      statusCode: 400,
    };
  }

  if (now > activity.open_to) {
    return {
      valid: false,
      error: API_CONSTANTS.ERRORS.VOTE_ENDED,
      statusCode: 400,
    };
  }

  return { valid: true };
}

function validateVotePayload(
  rule: "choose_all" | "choose_one",
  choose_one?: string,
  choose_all?: IChoiceAll[],
): { valid: boolean; error?: string; statusCode?: number } {
  if (rule === "choose_one" && !choose_one?.trim()) {
    return {
      valid: false,
      error: `${API_CONSTANTS.ERRORS.MISSING_FIELD}: choose_one`,
      statusCode: 400,
    };
  }

  if (rule === "choose_all" && (!choose_all || choose_all.length === 0)) {
    return {
      valid: false,
      error: `${API_CONSTANTS.ERRORS.MISSING_FIELD}: choose_all`,
      statusCode: 400,
    };
  }

  return { valid: true };
}

function serializeVote(vote: {
  toObject?: (options?: { flattenObjectIds?: boolean }) => unknown;
}): Document {
  if (typeof vote.toObject === "function") {
    return vote.toObject({ flattenObjectIds: true }) as Document;
  }
  return structuredClone(vote) as Document;
}

/**
 * Creates a vote with proper anonymization
 */
export async function createVote(params: CreateVoteParams): Promise<{
  success: boolean;
  vote?: Document;
  error?: string;
  statusCode?: number;
}> {
  const { activity_id, rule, choose_all, choose_one, student_id } = params;

  try {
    // Get activity
    const activity = (await Activity.findById(
      activity_id,
    )) as ActivityDocument | null;
    if (!activity) {
      return {
        success: false,
        error: API_CONSTANTS.ERRORS.ACTIVITY_NOT_FOUND,
        statusCode: 404,
      };
    }

    // Validate rule matches activity
    if (activity.rule !== rule) {
      return {
        success: false,
        error: API_CONSTANTS.ERRORS.RULE_MISMATCH,
        statusCode: 400,
      };
    }

    // Validate voting eligibility
    const eligibilityCheck = await validateVotingEligibility(
      activity,
      student_id,
    );
    if (!eligibilityCheck.valid) {
      return {
        success: false,
        error: eligibilityCheck.error,
        statusCode: eligibilityCheck.statusCode,
      };
    }

    // Validate payload matches rule
    const payloadCheck = validateVotePayload(rule, choose_one, choose_all);
    if (!payloadCheck.valid) {
      return {
        success: false,
        error: payloadCheck.error,
        statusCode: payloadCheck.statusCode,
      };
    }

    // Get option IDs and validate
    const optionIds =
      rule === "choose_all"
        ? (choose_all ?? []).map((c) => c.option_id.toString())
        : [choose_one as string];

    const optionValidation = await validateOptions(activity_id, optionIds);
    if (!optionValidation.valid) {
      return {
        success: false,
        error: optionValidation.error,
        statusCode: optionValidation.statusCode,
      };
    }

    // Validate remarks for choose_all
    if (rule === "choose_all" && choose_all) {
      const remarkValidation = validateVoteRemarks(choose_all);
      if (!remarkValidation.valid) {
        return {
          success: false,
          error: remarkValidation.error,
          statusCode: remarkValidation.statusCode,
        };
      }
    }

    // Create vote with UUID token for anonymity
    // Using UUID v4 which provides cryptographically secure random tokens
    // UUID v4 has 122 random bits, making brute force attacks computationally infeasible
    // (2^122 ≈ 5.3 × 10^36 possible values)
    // The GET endpoint also requires JWT authentication for additional security
    const token = uuidv4();
    const voteData: Record<string, unknown> = {
      activity_id,
      rule,
      token,
      created_at: new Date(),
      updated_at: new Date(),
      ...(rule === "choose_all"
        ? { choose_all }
        : { choose_one: choose_one as string }),
    };

    const vote = await Vote.create(voteData);

    // Add student_id to activity's voted users list
    await Activity.updateOne(
      { _id: activity_id },
      { $addToSet: { users: student_id } },
    );

    return {
      success: true,
      vote: serializeVote(vote),
    };
  } catch (error) {
    const errorMessage =
      error instanceof Error ? error.message : "Failed to create vote";
    return { success: false, error: errorMessage, statusCode: 500 };
  }
}

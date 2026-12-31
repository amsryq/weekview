import { useQuery } from "@tanstack/react-query";
import type { ImporterStep } from "./shared";

export type SourceKey = Extract<
	ImporterStep,
	"my-student" | "group-selector" | "course-slip"
>;

export interface SourceStatus {
	available: boolean;
	unavailableReason?: string;
}

const STATIC_SOURCE_STATUS = {
	"my-student": { available: true },
	"group-selector": { available: true },
	"course-slip": { available: true },
} satisfies Record<SourceKey, SourceStatus>;

type SourceStatusProvider = () =>
	| Record<SourceKey, SourceStatus>
	| Promise<Record<SourceKey, SourceStatus>>;

let provider: SourceStatusProvider = () => STATIC_SOURCE_STATUS;

export function setSourceStatusProvider(p: SourceStatusProvider) {
	provider = p;
}

export function useSourceStatuses(): Record<SourceKey, SourceStatus> {
	const { data } = useQuery({
		queryKey: ["uitm", "source-statuses"],
		queryFn: () => provider(),
		placeholderData: STATIC_SOURCE_STATUS,
	});
	return data ?? STATIC_SOURCE_STATUS;
}

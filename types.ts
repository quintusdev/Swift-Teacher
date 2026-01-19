
export enum MessageRole {
  MENTOR = 'mentor',
  STUDENT = 'student'
}

export interface ChatMessage {
  id: string;
  role: MessageRole;
  content: string;
  timestamp: Date;
}

export interface LessonState {
  currentConcept: string;
  completedConcepts: string[];
}

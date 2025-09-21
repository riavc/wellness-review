import { supabase } from "./supabase-client";

// Sample data for demonstration purposes
const sampleModalities = [
  {
    id: 1,
    name: "Cognitive Behavioral Therapy (CBT)",
    description: "A structured, goal-oriented therapy that helps individuals identify and change negative thought patterns and behaviors. CBT is effective for treating anxiety, depression, and various mental health conditions.",
    category: "Psychotherapy",
    common_conditions: ["Anxiety", "Depression", "PTSD", "OCD"]
  },
  {
    id: 2,
    name: "Mindfulness-Based Stress Reduction (MBSR)",
    description: "An evidence-based program that combines mindfulness meditation and yoga to help people cope with stress, pain, and illness. It teaches present-moment awareness and acceptance.",
    category: "Mindfulness",
    common_conditions: ["Stress", "Chronic Pain", "Anxiety", "Depression"]
  },
  {
    id: 3,
    name: "Dialectical Behavior Therapy (DBT)",
    description: "A type of cognitive-behavioral therapy that focuses on teaching people skills to manage emotions, improve relationships, and cope with distress. Originally developed for borderline personality disorder.",
    category: "Psychotherapy",
    common_conditions: ["BPD", "Self-harm", "Emotional Dysregulation", "Substance Abuse"]
  },
  {
    id: 4,
    name: "Eye Movement Desensitization and Reprocessing (EMDR)",
    description: "A psychotherapy approach that helps people heal from trauma and other distressing life experiences. It uses bilateral stimulation while processing traumatic memories.",
    category: "Trauma Therapy",
    common_conditions: ["PTSD", "Trauma", "Anxiety", "Phobias"]
  },
  {
    id: 5,
    name: "Art Therapy",
    description: "A form of psychotherapy that uses creative expression through art-making to improve mental health and well-being. It helps people explore emotions, develop self-awareness, and cope with stress.",
    category: "Creative Therapy",
    common_conditions: ["Trauma", "Depression", "Anxiety", "Communication Issues"]
  },
  {
    id: 6,
    name: "Acceptance and Commitment Therapy (ACT)",
    description: "A form of psychotherapy that uses acceptance and mindfulness strategies to help people live more fully in the present moment and take action based on their values.",
    category: "Psychotherapy",
    common_conditions: ["Anxiety", "Depression", "Chronic Pain", "OCD"]
  }
];

export async function getTherapyModalities() {
  try {
    const { data, error } = await supabase
      .from("therapy_modalities")
      .select("*");

    if (error) {
      console.error("Error fetching resources:", error);
      // Return sample data if database is not available
      return sampleModalities;
    }
    return data && data.length > 0 ? data : sampleModalities;
  } catch (error) {
    console.error("Error in getTherapyModalities: ", error);
    // Return sample data if there's any error
    return sampleModalities;
  }
}

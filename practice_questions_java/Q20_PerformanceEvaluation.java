import java.util.Scanner;

public class Q20_PerformanceEvaluation {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        System.out.print("Enter performance score (0-100): ");
        int score = in.nextInt();
        if (score < 0 || score > 100) System.out.println("Invalid score.");
        else if (score >= 90) System.out.println("Excellent");
        else if (score >= 75) System.out.println("Very Good");
        else if (score >= 60) System.out.println("Good");
        else if (score >= 40) System.out.println("Average");
        else System.out.println("Needs Improvement");
    }
}

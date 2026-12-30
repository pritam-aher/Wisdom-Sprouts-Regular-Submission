import java.util.Scanner;

public class EmployeeEvaluation {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter performance score (0-100): ");
        int score = sc.nextInt();

        if (score < 0 || score > 100) {
            System.out.println("Invalid score");
        } else if (score >= 90) {
            System.out.println("Performance: Excellent");
        } else if (score >= 75) {
            System.out.println("Performance: Very Good");
        } else if (score >= 60) {
            System.out.println("Performance: Good");
        } else if (score >= 40) {
            System.out.println("Performance: Average");
        } else {
            System.out.println("Performance: Needs Improvement");
        }
        sc.close();
    }
}
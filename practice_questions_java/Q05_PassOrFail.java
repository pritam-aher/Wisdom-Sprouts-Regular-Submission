import java.util.Scanner;

public class Q05_PassOrFail {
    // Assumption: 40 or more marks (out of 100) is a pass.
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        System.out.print("Enter marks (0-100): ");
        double marks = in.nextDouble();
        if (marks < 0 || marks > 100) System.out.println("Invalid marks.");
        else System.out.println(marks >= 40 ? "Pass" : "Fail");
    }
}

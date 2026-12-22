import java.util.Scanner;

public class Q08_Grade {
    // Assumed bands: A >= 90, B >= 80, C >= 70, D >= 60, E >= 40, otherwise F.
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        System.out.print("Enter marks (0-100): ");
        double m = in.nextDouble();
        if (m < 0 || m > 100) System.out.println("Invalid marks.");
        else if (m >= 90) System.out.println("Grade A");
        else if (m >= 80) System.out.println("Grade B");
        else if (m >= 70) System.out.println("Grade C");
        else if (m >= 60) System.out.println("Grade D");
        else if (m >= 40) System.out.println("Grade E");
        else System.out.println("Grade F");
    }
}

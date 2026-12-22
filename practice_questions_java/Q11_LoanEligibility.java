import java.util.Scanner;

public class Q11_LoanEligibility {
    // Example rule (the worksheet gives no criteria): age 21-60 and monthly salary >= Rs 25,000.
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        System.out.print("Enter age and monthly salary (Rs): ");
        int age = in.nextInt();
        double salary = in.nextDouble();
        if (age < 0 || salary < 0) System.out.println("Invalid age or salary.");
        else System.out.println(age >= 21 && age <= 60 && salary >= 25000
                ? "Eligible for loan" : "Not eligible for loan");
    }
}

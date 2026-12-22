import java.util.Scanner;

public class Q04_VotingEligibility {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        System.out.print("Enter age: ");
        int age = in.nextInt();
        if (age < 0) System.out.println("Age cannot be negative.");
        else System.out.println(age >= 18 ? "Eligible to vote" : "Not eligible to vote");
    }
}

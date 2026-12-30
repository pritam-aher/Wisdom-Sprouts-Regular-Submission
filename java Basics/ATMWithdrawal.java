import java.util.Scanner;

public class ATMWithdrawal {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int correctPin = 1234;
        double balance = 10000.0;

        System.out.print("Enter PIN: ");
        int pin = sc.nextInt();

        if (pin != correctPin) {
            System.out.println("Incorrect PIN.");
        } else {
            System.out.print("Enter withdrawal amount: ");
            double amount = sc.nextDouble();

            if (amount <= 0) {
                System.out.println("Invalid amount. Withdrawal amount must be positive.");
            } else if (amount > balance) {
                System.out.println("Insufficient balance.");
            } else {
                balance -= amount;
                System.out.println("Withdrawal successful!");
                System.out.println("Remaining balance: ₹" + balance);
            }
        }
        sc.close();
    }
}
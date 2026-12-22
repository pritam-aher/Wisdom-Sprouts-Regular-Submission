import java.util.Scanner;

public class Q16_ATMWithdrawal {
    // Demo setup: PIN 1234 and opening balance Rs 10,000.
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        final int correctPin = 1234;
        double balance = 10000.00;
        System.out.print("Enter PIN: ");
        int pin = in.nextInt();
        if (pin != correctPin) {
            System.out.println("Incorrect PIN.");
            return;
        }
        System.out.print("Enter withdrawal amount (Rs): ");
        double amount = in.nextDouble();
        if (amount <= 0) System.out.println("Withdrawal amount must be positive.");
        else if (amount > balance) System.out.println("Insufficient balance.");
        else {
            balance -= amount;
            System.out.printf("Withdrawal successful. Remaining balance: Rs %.2f%n", balance);
        }
    }
}

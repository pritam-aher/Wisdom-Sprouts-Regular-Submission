import java.util.Scanner;

public class Q17_ShoppingDiscount {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        System.out.print("Enter bill amount (Rs): ");
        double bill = in.nextDouble();
        if (bill < 0) { System.out.println("Bill cannot be negative."); return; }
        double rate = bill >= 10000 ? 0.15 : bill >= 5000 ? 0.10 : bill >= 1000 ? 0.05 : 0.0;
        double discount = bill * rate;
        System.out.printf("Discount: Rs %.2f%nFinal bill: Rs %.2f%n", discount, bill - discount);
    }
}

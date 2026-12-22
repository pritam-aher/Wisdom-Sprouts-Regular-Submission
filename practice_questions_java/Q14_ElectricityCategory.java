import java.util.Scanner;

public class Q14_ElectricityCategory {
    // Example categories because the worksheet does not define the ranges.
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        System.out.print("Enter electricity units consumed: ");
        int units = in.nextInt();
        if (units < 0) System.out.println("Units cannot be negative.");
        else if (units <= 100) System.out.println("Low consumption");
        else if (units <= 300) System.out.println("Medium consumption");
        else System.out.println("High consumption");
    }
}

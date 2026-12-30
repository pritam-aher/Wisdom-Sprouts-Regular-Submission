import java.util.Scanner;

public class ElectricityCategory {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter electricity units consumed: ");
        int units = sc.nextInt();

        if (units < 0) {
            System.out.println("Invalid units");
        } else if (units <= 100) {
            System.out.println("Category: Low Consumption");
        } else if (units <= 300) {
            System.out.println("Category: Medium Consumption");
        } else {
            System.out.println("Category: High Consumption");
        }
        sc.close();
    }
}
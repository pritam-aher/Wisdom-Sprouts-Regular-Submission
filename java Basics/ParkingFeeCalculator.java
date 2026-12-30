import java.util.Scanner;

public class ParkingFeeCalculator {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter parking duration in hours: ");
        int hours = sc.nextInt();

        if (hours <= 0) {
            System.out.println("Invalid hours");
        } else if (hours <= 2) {
            System.out.println("Parking Fee: ₹30");
        } else if (hours <= 5) {
            System.out.println("Parking Fee: ₹60");
        } else {
            System.out.println("Parking Fee: ₹100");
        }
        sc.close();
    }
}
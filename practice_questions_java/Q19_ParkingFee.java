import java.util.Scanner;

public class Q19_ParkingFee {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        System.out.print("Enter parking duration in hours: ");
        double hours = in.nextDouble();
        if (hours < 0) System.out.println("Duration cannot be negative.");
        else if (hours == 0) System.out.println("Parking fee: Rs 0");
        else if (hours <= 2) System.out.println("Parking fee: Rs 30");
        else if (hours <= 5) System.out.println("Parking fee: Rs 60");
        else System.out.println("Parking fee: Rs 100");
    }
}

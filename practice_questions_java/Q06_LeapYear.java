import java.util.Scanner;

public class Q06_LeapYear {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        System.out.print("Enter a year: ");
        int year = in.nextInt();
        boolean leap = year > 0 && (year % 400 == 0 || (year % 4 == 0 && year % 100 != 0));
        System.out.println(year > 0 ? (leap ? "Leap year" : "Not a leap year") : "Invalid year.");
    }
}

import java.util.Scanner;

public class Q18_MovieTicketPrice {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        System.out.print("Enter age: ");
        int age = in.nextInt();
        if (age < 0) System.out.println("Age cannot be negative.");
        else {
            int price = age < 5 ? 0 : age <= 12 ? 100 : age <= 59 ? 200 : 120;
            System.out.println("Ticket price: Rs " + price);
        }
    }
}

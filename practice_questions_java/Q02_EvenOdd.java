
import java.util.Scanner;

public class Q02_EvenOdd {

    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        System.out.print("Enter an integer: ");
        long n = in.nextLong();
        System.out.println(n % 2 == 0 ? "Even" : "Odd");
    }
}

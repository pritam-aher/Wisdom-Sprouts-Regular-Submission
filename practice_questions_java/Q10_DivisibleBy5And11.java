import java.util.Scanner;

public class Q10_DivisibleBy5And11 {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        System.out.print("Enter an integer: ");
        long n = in.nextLong();
        System.out.println(n % 5 == 0 && n % 11 == 0
                ? "Divisible by both 5 and 11" : "Not divisible by both 5 and 11");
    }
}

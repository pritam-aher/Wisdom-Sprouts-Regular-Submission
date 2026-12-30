
import java.util.Scanner;

public class main02 {
    public static void main(String[] args) {

        Scanner sc = new Scanner(System.in);

        System.out.print("Enter limit: ");
        int n = sc.nextInt();

        int sum = 0;
        int i = 1;

        if (n >= 1) {
            do {
                sum = sum + i;
                i++;

            } while (i <= n);
        }

        System.out.println("Sum = " + sum);
    }
}

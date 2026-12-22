import java.util.Scanner;

public class Q09_VowelOrConsonant {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        System.out.print("Enter one character: ");
        String s = in.next();
        if (s.length() != 1 || !Character.isLetter(s.charAt(0))) {
            System.out.println("Please enter a single alphabetic character.");
            return;
        }
        char ch = Character.toLowerCase(s.charAt(0));
        System.out.println("aeiou".indexOf(ch) >= 0 ? "Vowel" : "Consonant");
    }
}

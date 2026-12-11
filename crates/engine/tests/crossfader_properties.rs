use engine::crossfader::{Gains, equal_power, mix_into};
use proptest::prelude::*;

const TOLERANCE: f32 = 1e-5;

fn sample() -> impl Strategy<Value = f32> {
    -1.0f32..=1.0
}

proptest! {
    #[test]
    fn gains_stay_in_range_for_any_input(position in any::<f32>()) {
        let gains = equal_power(position);
        prop_assert!((0.0..=1.0).contains(&gains.a));
        prop_assert!((0.0..=1.0).contains(&gains.b));
    }

    #[test]
    fn total_power_is_constant(position in 0.0f32..=1.0) {
        let gains = equal_power(position);
        let power = gains.a * gains.a + gains.b * gains.b;
        prop_assert!((power - 1.0).abs() < TOLERANCE);
    }

    #[test]
    fn moving_towards_b_never_makes_a_louder(first in 0.0f32..=1.0, second in 0.0f32..=1.0) {
        let (low, high) = if first <= second { (first, second) } else { (second, first) };
        let (at_low, at_high) = (equal_power(low), equal_power(high));
        prop_assert!(at_high.a <= at_low.a + TOLERANCE);
        prop_assert!(at_high.b + TOLERANCE >= at_low.b);
    }

    #[test]
    fn mix_is_never_louder_than_both_decks_together(
        a in prop::collection::vec(sample(), 0..64),
        b in prop::collection::vec(sample(), 0..64),
        position in 0.0f32..=1.0,
    ) {
        let mut out = vec![0.0f32; a.len().min(b.len())];
        mix_into(&mut out, &a, &b, equal_power(position));
        for ((mixed, a), b) in out.iter().zip(&a).zip(&b) {
            prop_assert!(mixed.is_finite());
            prop_assert!(mixed.abs() <= a.abs() + b.abs() + TOLERANCE);
        }
    }
}

#[test]
fn fully_left_plays_only_deck_a() {
    assert_eq!(equal_power(0.0), Gains { a: 1.0, b: 0.0 });
}

#[test]
fn fully_right_plays_only_deck_b() {
    assert_eq!(equal_power(1.0), Gains { a: 0.0, b: 1.0 });
}

#[test]
fn not_a_number_falls_back_to_the_centre() {
    assert_eq!(equal_power(f32::NAN), equal_power(0.5));
}

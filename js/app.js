class CalorieTracker {
	constructor() {
		((this._calorieLimit = 1000),
			(this._totalCalories = 0),
			(this._meals = []),
			(this._workouts = []));
		this._displayCalorieLimit();
		this._render();
	}
	//Public methods/API
	addmeal(meal) {
		this._meals.push(meal);
		this._totalCalories += meal.calories;
		this._render();
	}
	addWorkout(workout) {
		this._workouts.push(workout);
		this._totalCalories -= workout.calories;
		this._render();
	}
	//Private methods
	_displayCalorieLimit() {
		const caloriesLimitEl = document.querySelector('#calories-limit');
		caloriesLimitEl.innerHTML = this._calorieLimit;
	}
	_displayTotalCalories() {
		const caloriesTotalEl = document.querySelector('#calories-total');
		caloriesTotalEl.innerHTML = this._totalCalories;
	}
	_displayCaloriesConsumed() {
		const caloriesConsumedEl = document.querySelector('#calories-consumed');
		const consumed = this._meals.reduce((total, meal) => (total += meal.calories), 0);
		caloriesConsumedEl.innerHTML = consumed;
	}
	_displayCaloriesBurned() {
		const caloriesBurnedEl = document.querySelector('#calories-burned');
		const burned = this._workouts.reduce(
			(total, workout) => (total += workout.calories),
			0
		);
		caloriesBurnedEl.innerHTML = burned;
	}
	_displayCaloriesRemaining() {
		const caloriesRemainingEl = document.querySelector('#calories-remaining');
		const remaining = this._calorieLimit - this._totalCalories;
		caloriesRemainingEl.innerHTML = remaining;

		const caloriesRemainingContEl = document.querySelector('#calories-remaining-cont');
		if (remaining <= 0) {
			caloriesRemainingContEl.classList.remove('bg-light');
			caloriesRemainingContEl.classList.add('bg-danger');
		} else {
			caloriesRemainingContEl.classList.remove('bg-danger');
			caloriesRemainingContEl.classList.add('bg-light');
		}
	}
	_displayProgressBar() {
		const progressBarEl = document.querySelector('.progress-bar');
		const progress = this._totalCalories / this._calorieLimit;
		progressBarEl.style.width = `${progress * 100}%`;
		if (progress >= 1) {
			progressBarEl.classList.add('bg-danger');
		} else {
			progressBarEl.classList.remove('bg-danger');
		}
	}
	_render() {
		this._displayTotalCalories();
		this._displayCaloriesConsumed();
		this._displayCaloriesBurned();
		this._displayCaloriesRemaining();
		this._displayProgressBar();
	}
}
class Meals {
	constructor(name, calories) {
		this.id = Math.random().toString(16).slice(2);
		this.name = name;
		this.calories = calories;
	}
}
class Workouts {
	constructor(name, calories) {
		this.id = Math.random().toString(16).slice(2);
		this.name = name;
		this.calories = calories;
	}
}

const tracker = new CalorieTracker();
const breakfast = new Meals('Breakfast', 500);
const bikeride = new Workouts('Bikeride', 250);

tracker.addmeal(breakfast);
tracker.addWorkout(bikeride);

class CalorieTracker {
	constructor() {
		this._calorieLimit = Storage.getCalorieLimit();
		this._totalCalories = Storage.getTotalCalories();
		this._meals = Storage.getMeals();
		this._workouts = Storage.getWorkouts();
		this._displayCalorieLimit();
		this._render();
		document.querySelector('#limit').value = this._calorieLimit;
	}
	//Public methods/API
	addMeal(meal) {
		this._meals.push(meal);
		this._totalCalories += meal.calories;
		Storage.updateMeals(this._meals);
		Storage.setTotalCalories(this._totalCalories);
		this._addEntryToDOM('meal', meal);
		this._render();
	}
	addWorkout(workout) {
		this._workouts.push(workout);
		this._totalCalories -= workout.calories;
		Storage.updateWorkouts(this._workouts);
		Storage.setTotalCalories(this._totalCalories);
		this._addEntryToDOM('workout', workout);
		this._render();
	}
	removeMeal(card) {
		const cardId = card.getAttribute('data-id');
		const arrItem = this._meals.find((meal) => meal.id === cardId);
		if (!arrItem) {
			return;
		}
		const calories = arrItem.calories;
		if (confirm('Are you sure?')) {
			this._totalCalories -= calories;
			this._meals = this._meals.filter((meal) => meal.id !== cardId);
			Storage.setTotalCalories(this._totalCalories);
			Storage.updateMeals(this._meals);
			card.remove();
			this._render();
		}
	}
	removeWorkout(card) {
		const cardId = card.getAttribute('data-id');
		const arrItem = this._workouts.find((workout) => workout.id === cardId);
		if (!arrItem) {
			return;
		}
		const calories = arrItem.calories;
		if (confirm('Are you sure?')) {
			this._totalCalories += calories;
			this._workouts = this._workouts.filter(
				(workout) => workout.id !== cardId
			);
			Storage.updateWorkouts(this._workouts);
			Storage.setTotalCalories(this._totalCalories);
			card.remove();
			this._render();
		}
	}
	loadItems() {
		this._meals.forEach((meal) => this._addEntryToDOM('meal', meal));
		this._workouts.forEach((workout) =>
			this._addEntryToDOM('workout', workout)
		);
	}
	reset() {
		this._totalCalories = 0;
		this._meals = [];
		this._workouts = [];
		Storage.clearAll();
		this._render();
	}
	setLimit(limit) {
		this._calorieLimit = limit;
		Storage.setCalorieLimit(limit);
		this._displayCalorieLimit();
		this._render();
	}
	//Private methods
	_addEntryToDOM(type, item) {
		const list = document.querySelector(`#${type}-items`);
		const div = document.createElement('div');
		div.classList.add('card', 'my-2', 'entry');
		div.setAttribute('data-id', item.id);
		div.innerHTML = `
			<div class="card-body">
              <div class="d-flex align-items-center justify-content-between">
            	<h4 class="entry-name mx-1">${item.name}</h4>
            	<div
            	  class="${type === 'meal' ? 'bg-primary' : 'bg-secondary'} fs-1  text-white text-center rounded-2 px-2 px-sm-5"
            	>${item.calories}</div>
            	<button class="delete btn btn-danger btn-sm mx-2">
            	  <i class="delete fa-solid fa-xmark"></i>
            	</button>
              </div>
        	</div>
		`;
		list.appendChild(div);
	}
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
		const consumed = this._meals.reduce(
			(total, meal) => (total += meal.calories),
			0
		);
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
		const container = document.querySelector('#calories-remaining-cont');
		const caloriesRemainingEl = container.querySelector('#calories-remaining');
		const remaining = this._calorieLimit - this._totalCalories;
		caloriesRemainingEl.innerHTML = remaining;
		if (remaining <= 0) {
			container.classList.remove('bg-light');
			container.classList.add('bg-danger');
		} else {
			container.classList.remove('bg-danger');
			container.classList.add('bg-light');
		}
	}
	_displayProgressBar() {
		const progressEl = document.querySelector('.progress-bar');
		const progress = this._totalCalories / this._calorieLimit;
		progressEl.style.width = `${Math.max(progress * 100, 0)}%`;
		if (progress >= 1) {
			progressEl.classList.add('bg-danger');
		} else {
			progressEl.classList.remove('bg-danger');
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

class Storage {
	static getCalorieLimit() {
		let calorieLimit;
		if (localStorage.getItem('calorieLimit') === null) {
			calorieLimit = 2000;
		} else {
			calorieLimit = +localStorage.getItem('calorieLimit');
		}
		return calorieLimit;
	}
	static setCalorieLimit(limit) {
		localStorage.setItem('calorieLimit', limit);
	}
	static getTotalCalories() {
		let totalCalories;
		if (localStorage.getItem('totalCalories') === null) {
			totalCalories = 0;
		} else {
			totalCalories = +localStorage.getItem('totalCalories');
		}
		return totalCalories;
	}
	static setTotalCalories(total) {
		localStorage.setItem('totalCalories', total);
	}
	static getMeals() {
		let meals;
		if (localStorage.getItem('meals') === null) {
			meals = [];
		} else {
			meals = JSON.parse(localStorage.getItem('meals'));
		}
		return meals;
	}
	static updateMeals(mealsArr) {
		localStorage.setItem('meals', JSON.stringify(mealsArr));
	}
	static getWorkouts() {
		let workouts;
		if (localStorage.getItem('workouts') === null) {
			workouts = [];
		} else {
			workouts = JSON.parse(localStorage.getItem('workouts'));
		}
		return workouts;
	}
	static updateWorkouts(workoutsArr) {
		localStorage.setItem('workouts', JSON.stringify(workoutsArr));
	}
	static clearAll() {
		localStorage.removeItem('totalCalories');
		localStorage.removeItem('meals');
		localStorage.removeItem('workouts');
	}
}

class App {
	constructor() {
		this._tracker = new CalorieTracker();
		this._tracker.loadItems();
		this._loadEventListeners();
	}
	_loadEventListeners() {
		document
			.querySelector('#meal-form')
			.addEventListener('submit', this._newItem.bind(this, 'meal'));
		document
			.querySelector('#workout-form')
			.addEventListener('submit', this._newItem.bind(this, 'workout'));
		document
			.querySelector('#meal-items')
			.addEventListener('click', this._removeItem.bind(this, 'meal'));
		document
			.querySelector('#workout-items')
			.addEventListener('click', this._removeItem.bind(this, 'workout'));
		document
			.querySelector('#filter-meals')
			.addEventListener('input', this._filterItems.bind(this, 'meal'));
		document
			.querySelector('#filter-workouts')
			.addEventListener('input', this._filterItems.bind(this, 'workout'));
		document
			.querySelector('#reset')
			.addEventListener('click', this._reset.bind(this));
		document
			.querySelector('#limit-form')
			.addEventListener('submit', this._setLimit.bind(this));
		document.querySelector('.modal').addEventListener('shown.bs.modal', () => {
			document.querySelector('#limit').focus();
		});
		document
			.querySelector('#collapse-meal')
			.addEventListener('shown.bs.collapse', () => {
				document.querySelector('#meal-name').focus();
			});
		document
			.querySelector('#collapse-workout')
			.addEventListener('shown.bs.collapse', () => {
				document.querySelector('#workout-name').focus();
			});
	}
	_newItem(type, e) {
		e.preventDefault();
		const nameInput = document.querySelector(`#${type}-name`);
		const caloriesInput = document.querySelector(`#${type}-calories`);
		if (nameInput.value === '' || caloriesInput.value === '') {
			alert('Please fill in all fields');
			return;
		}
		if (caloriesInput.value < 0) {
			alert('Please enter a positive number.');
			return;
		}
		if (type === 'meal') {
			const meal = new Meals(nameInput.value, +caloriesInput.value);
			this._tracker.addMeal(meal);
		} else if (type === 'workout') {
			const workout = new Workouts(nameInput.value, +caloriesInput.value);
			this._tracker.addWorkout(workout);
		}
		nameInput.value = '';
		caloriesInput.value = '';
		const collapseItem = document.querySelector(`#collapse-${type}`);
		const bsCollapse = new bootstrap.Collapse(collapseItem, { toggle: true });
	}
	_removeItem(type, e) {
		if (!e.target.classList.contains('delete')) {
			return;
		}
		const card = e.target.closest('.card');
		if (type === 'meal') {
			this._tracker.removeMeal(card);
		} else if (type === 'workout') {
			this._tracker.removeWorkout(card);
		}
	}
	_filterItems(type, e) {
		const searchTerm = e.target.value.toLowerCase();
		const listContainer = document.querySelector(`#${type}-items`);
		const list = listContainer.querySelectorAll('.card');
		list.forEach((card) => {
			const itemName = card
				.querySelector('.entry-name')
				.innerText.toLowerCase();
			if (!itemName.includes(searchTerm)) {
				card.classList.add('hidden');
			} else {
				card.classList.remove('hidden');
			}
		});
	}
	_reset() {
		if (confirm('This will reset the entire day!')) {
			this._tracker.reset();
			document.querySelectorAll('.entry').forEach((entry) => entry.remove());
			document
				.querySelectorAll('.form-control')
				.forEach((input) => (input.value = ''));
		}
	}
	_setLimit(e) {
		e.preventDefault();
		const modalEl = document.querySelector('#limit-modal');
		const inputEl = modalEl.querySelector('#limit');
		const limit = +inputEl.value;
		if (!limit || limit <= 0) {
			alert('Please enter a positive number');
			return;
		}
		this._tracker.setLimit(limit);
		inputEl.value = '';
		const modal = bootstrap.Modal.getInstance(modalEl);
		modal.hide();
	}
}

const app = new App();

# SENG JavaFX-to-Web UI Integration Port Demo

Web UI demo of ported JavaFX GUI software engineering projects completed at the University of Canterbury:
* SENG201: Christchurch International Airport Parking
* SENG301: New Zealand Transport Authority (NZTA) Warrant of Fitness (WoF) Vehicle Registration
> Note: courses/projects are completed before ChatGPT and other Gen-AI models have been publicly available

There are two existing vehicle owner registrations in the SQLite DB sample:
```console
email: one@test.com
password: one
```
```console
email: two@test.com
password: two
```

## Original JavaFX GUI/CLI App Project Test Results

<details><summary>SENG201 Christchurch International Airport Parking GUI/CLI Test Suite</summary>
      
> Unit test results are generated from a workflow run on a University of Canterbury JavaFX GUI/CLI project.

| Test Status | Count |
|---|---:|
| Passed | 125 |
| Failed | 0 |
| Skipped | 0 |

```console
[PASS] addLot
[PASS] vehicleFor
[PASS] getParkingLot
[PASS] parkOptions
[PASS] setArrival
[PASS] getDeparture
[PASS] identityCrisis
[PASS] regNo
[PASS] getArrival
[PASS] setDeparture
[PASS] getParkingLot
[PASS] setParkingLot
[PASS] setOwner
[PASS] getOwner
[PASS] computeChargeForOneDayOneMin
[PASS] computeChargeForOneMin
[PASS] computeChargeForTwentyThreeHoursOneMin
[PASS] computeChargeForTwoDaysZeroMin
[PASS] computeChargeForTwoDaysSixteenHoursOneMin
[PASS] computeChargeForEightDaysZeroMin
[PASS] computeChargeForTwentyFiveDaysThirteenHoursOneMin
[PASS] computeChargeForThreeDaysZeroMin
[PASS] computeChargeForTwoDaysOneMin
[PASS] computeChargeForZeroTime
[PASS] computeChargeForFiveDaysTwentyThreeHoursOneMin
[PASS] computeChargeForOneDaySevenHoursZeroMin
[PASS] computeChargeForOneDayZeroMin
[PASS] computeChargeForThreeDaysOneMin
[PASS] computeChargeForOneDayOneMin
[PASS] computeChargeForOneMin
[PASS] computeChargeForTwentyThreeHoursOneMin
[PASS] computeChargeForTwoDaysZeroMin
[PASS] computeChargeForTwoDaysSixteenHoursOneMin
[PASS] computeChargeForEightDaysZeroMin
[PASS] computeChargeForTwentyFiveDaysThirteenHoursOneMin
[PASS] computeChargeForThreeDaysZeroMin
[PASS] computeChargeForTwoDaysOneMin
[PASS] computeChargeForZeroTime
[PASS] computeChargeForFiveDaysTwentyThreeHoursOneMin
[PASS] computeChargeForOneDaySevenHoursZeroMin
[PASS] computeChargeForOneDayZeroMin
[PASS] computeChargeForThreeDaysOneMin
[PASS] computeChargeForOneDayOneMin
[PASS] computeChargeForTwentyThreeHoursOneMin
[PASS] computeChargeForThirteenDaysOneHourZeroMin
[PASS] computeChargeForOneDayTwentyThreeHoursOneMin
[PASS] computeChargeForOneDayOneHourZeroMin
[PASS] computeChargeForFourDaysZeroMin
[PASS] computeChargeForOneDayTwoHoursZeroMin
[PASS] computeChargeForOneDayTwoHoursOneMin
[PASS] computeChargeForTwoHoursOneMinute
[PASS] computeChargeForTwentyThreeHoursZeroMin
[PASS] computeChargeForOneDayTwentyThreeHoursZeroMin
[PASS] computeChargeForZeroTime
[PASS] computeChargeForOneDayOneHourOneMin
[PASS] computeChargeForThirtyDaysTwentyThreeHoursOneMin
[PASS] computeChargeForNineDaysZeroMin
[PASS] computeChargeForOneDayZeroMin
[PASS] computeChargeForTwentyOneDaysTwoHoursOneMin
[PASS] computeChargeForOneHourZeroMin
[PASS] computeChargeForOneMin
[PASS] computeChargeForOneHourOneMin
[PASS] computeChargeForTwentyThreeHoursOneMin
[PASS] computeChargeForSixteenMin
[PASS] computeChargeForTwoHoursOneMin
[PASS] computeChargeForTwentyThreeDaysTwoHoursOneMin
[PASS] computeChargeForTwoDaysOneHourZeroMin
[PASS] computeChargeForSixDaysTwentyThreeHoursOneMin
[PASS] computeChargeForFiveDaysTwentyThreeHoursZeroMin
[PASS] computeChargeForFifteenMin
[PASS] computeChargeForOneDayZeroHoursZeroMin
[PASS] computeChargeForTwoHoursZeroMin
[PASS] computeChargeForOneDayZeroHoursOneMin
[PASS] computeChargeForFortyOneMin
[PASS] computeChargeForThreeHoursOneMin
[PASS] computeChargeForThreeHoursZeroMin
[PASS] computeChargeForFourDaysOneHourOneMin
[PASS] computeChargeForFourHoursZeroMin
[PASS] computeChargeForFourDaysTwoHoursOneMin
[PASS] computeChargeForFourDaysTwoHoursZeroMin
[PASS] computeChargeForFortyMin
[PASS] computeChargeForFourDaysThreeHoursZeroMin
[PASS] computeChargeForZeroTime
[PASS] computeChargeForFourDaysThreeHoursOneMin
[PASS] computeChargeForOneHourZeroMin
[PASS] computeChargeForOneDayOneMin
[PASS] computeChargeForOneHourOneMin
[PASS] computeChargeForTwentyThreeHoursOneMin
[PASS] computeChargeForTwoHoursOneMin
[PASS] computeChargeForSevenDaysZeroHoursOneMin
[PASS] computeChargeForSevenDaysOneHourZeroMin
[PASS] computeChargeForSixDaysTwentyThreeHoursOneMin
[PASS] computeChargeForOneDayOneHourZeroMin
[PASS] computeChargeForFourteenDaysThreeHoursZeroMin
[PASS] computeChargeForTwoHoursZeroMin
[PASS] computeChargeForThreeHoursOneMin
[PASS] computeChargeForFourDaysTwoHoursOneMin
[PASS] computeChargeForZeroTime
[PASS] computeChargeForSevenDaysZeroHoursZeroMin
[PASS] computeChargeForThreeDaysOneHourOneMin
[PASS] computeChargeForOneDayZeroMin
[PASS] computeChargeForFiveDaysThreeHoursOneMin
[PASS] occupancy
[PASS] occupants
[PASS] capacity
[PASS] getDuration
[PASS] admit
[PASS] release
[PASS] availability
[PASS] computeChargeForTwentyNineDaysTwentyThreeHoursOneMin
[PASS] computeChargeForOneDayOneMin
[PASS] computeChargeForOneHourOneMin
[PASS] computeChargeForTwentyThreeHoursOneMin
[PASS] computeChargeForTwoHoursOneMin
[PASS] computeChargeForTwentyOneDaysThreeHoursZeroMin
[PASS] computeChargeForTwentyFourDaysThreeHoursOneMin
[PASS] computeChargeForOneDayOneHourZeroMin
[PASS] computeChargeForTwoHoursZeroMin
[PASS] computeChargeForThreeHoursOneMin
[PASS] computeChargeForElevenDaysTwoHoursZeroMin
[PASS] computeChargeForTwentyDaysTwoHoursOneMin
[PASS] computeChargeForZeroTime
[PASS] computeChargeForTwentyNineDaysTwentyThreeHoursZeroMin
[PASS] computeChargeForThreeDaysOneHourOneMin
[PASS] computeChargeForOneDayZeroMin
```
</details>

<details><summary>SENG301 NZTA WoF Vehicle Registration GUI/CLI BDD Acceptance-Test</summary>
   
> Cucumber test results are generated from a workflow run on a University of Canterbury JavaFX GUI/CLI project.

| Scenario Status | Count |
|---|---:|
| Passed | 35 |
| Failed | 0 |
| Skipped | 0 |

```gherkin
Feature: Vehicle Owner Account Management
--------------------------------

Scenario: [PASS] Successfully register a new vehicle owner (email) to a WoF app account

  Given I am connected to the WoF app database
  And I am not yet registered to the WoF app - the email "joe@bloggs.com" is not registered to any existing account
  When I register a WoF app account given forename "Joe", surname "Bloggs", email "joe@bloggs.com" and password "pw"
  Then the owner must be in the database
  And a message "joe@bloggs.com successfully registered to the WoF app" must be displayed on the screen

Scenario: [PASS] Unsuccessfully register an existing vehicle owner (email) to a WoF app account

  Given I am connected to the WoF app database
  And the email "one@test.com" is registered to an existing account
  When I register a WoF app account given forename "Wrong", surname "Owner", email "one@test.com" and password "two"
  Then the owner with forename "WRONG", surname "OWNER" and password "two" must not be in the database with email "one@test.com"
  And the owner with forename "TEST", surname "DUMMY", and password "one" must be in the database with email "one@test.com"
  And a message "one@test.com is already registered to an account" must be displayed on the screen

Scenario: [PASS] Unsuccessfully register a new vehicle owner with an empty forename field to a WoF app account

  Given I am connected to the WoF app database
  And I am not yet registered to the WoF app - the email "zero@test.com" is not registered to any existing account
  When I register a WoF app account given forename "", surname "Dummy", email "zero@test.com" and password "zero"
  Then the owner with email "zero@test.com" must not be in the database

Scenario: [PASS] Unsuccessfully register a new vehicle owner with an empty surname field to a WoF app account

  Given I am connected to the WoF app database
  And I am not yet registered to the WoF app - the email "zero@test.com" is not registered to any existing account
  When I register a WoF app account given forename "Test", surname "", email "zero@test.com" and password "zero"
  Then the owner with email "zero@test.com" must not be in the database

Scenario: [PASS] Unsuccessfully register a new vehicle owner with an empty email field to a WoF app account

  Given I am connected to the WoF app database
  And I am not yet registered to the WoF app - the email "" is not registered to any existing account
  When I register a WoF app account given forename "Test", surname "Dummy", email "" and password "zero"
  Then the owner with email "zero@test.com" must not be in the database

Scenario: [PASS] Unsuccessfully register a new vehicle owner with an empty password field to a WoF app account

  Given I am connected to the WoF app database
  And I am not yet registered to the WoF app - the email "zero@test.com" is not registered to any existing account
  When I register a WoF app account given forename "Test", surname "Dummy", email "zero@test.com" and password ""
  Then the owner with email "zero@test.com" must not be in the database

Scenario: [PASS] A registered vehicle owner can login to their account

  Given I am connected to the WoF app database
  And the email "one@test.com" is registered to an existing account
  When I login with email "one@test.com" and password "one"
  Then I must be logged in to my account

Scenario: [PASS] A vehicle owner who is not registered cannot login

  Given I am connected to the WoF app database
  And I am not yet registered to the WoF app - the email "three@test.com" is not registered to any existing account
  When I login with email "three@test.com" and password "three"
  Then I must not be logged in to my account

Scenario: [PASS] A registered vehicle owner can view their account information

  Given I am connected to the WoF app database
  And the email "one@test.com" is registered to an existing account
  When I login with email "one@test.com" and password "one"
  And I view my account information
  Then a message containing "TEST", "DUMMY" and null for all other fields must be displayed on the screen

Scenario: [PASS] A registered vehicle owner can not update/edit their email information

  Given I am connected to the WoF app database
  And the email "one@test.com" is registered to an existing account
  When I login with email "one@test.com" and password "one"
  And the vehicle owner account "email" field is currently "one@test.com"
  And I update the vehicle owner account "email" field to "different@test.com"
  Then the vehicle owner account "email" field is currently "one@test.com"

Scenario: [PASS] A registered vehicle owner can update/edit their address information

  Given I am connected to the WoF app database
  And the email "one@test.com" is registered to an existing account
  When I login with email "one@test.com" and password "one"
  And the vehicle owner account "address_one" field is currently "empty/null"
  And the vehicle owner account "address_two" field is currently "empty/null"
  And I update the vehicle owner account "address-one" field to "NEW"
  And I update the vehicle owner account "address-two" field to "HOME"
  Then the vehicle owner account "address_one" field is currently "NEW"
  And the vehicle owner account "address_two" field is currently "HOME"

Scenario: [PASS] A registered vehicle owner can update/edit their phone information

  Given I am connected to the WoF app database
  And the email "one@test.com" is registered to an existing account
  When I login with email "one@test.com" and password "one"
  And the vehicle owner account "phone" field is currently "empty/null"
  And I update the vehicle owner account "phone" field to "012345678"
  Then the vehicle owner account "phone" field is currently "012345678"

Scenario: [PASS] A registered vehicle owner can update/edit their password information

  Given I am connected to the WoF app database
  And the email "one@test.com" is registered to an existing account
  When I login with email "one@test.com" and password "one"
  And the vehicle owner account "password" field is currently "one"
  And I update the vehicle owner account "password" field to "two"
  Then the vehicle owner account "password" field is currently "two"

Scenario: [PASS] A registered vehicle owner can remove their account

  Given I am connected to the WoF app database
  And the email "two@test.com" is registered to an existing account
  When I login with email "two@test.com" and password "two"
  And I remove the registered vehicle owner account
  Then the owner with email "two@test.com" must not be in the database

Scenario: [PASS] A vehicle owner can register a new account with an email from a removed account

  Given I am connected to the WoF app database
  And the email "four@test.com" is registered to an existing account
  And I am logged in to my account with email "four@test.com" and password "four"
  When I remove the registered vehicle owner account
  And the owner with email "four@test.com" must not be in the database
  And I register a WoF app account given forename "New", surname "Dummy", email "four@test.com" and password "four"
  Then the owner must be in the database
  And a message "four@test.com successfully registered to the WoF app" must be displayed on the screen


Feature: Vehicle Registration Management
-------------------------------

Scenario: [PASS] Successfully register a new vehicle to an owner's WoF app account

  Given I am connected to the WoF app database
  And I am logged in to my account with email "one@test.com" and password "one"
  And the vehicle with plate "NEW123" is not in the database
  When I register a vehicle with plate "NEW123", make "Toyota", model "Corolla", manufacture date "2010-01-01", address one "A", address two "Home", type "MA", and fuel type "petrol"
  Then the vehicle with plate "NEW123" is now in the database
  And a message "NEW123 successfully registered to one@test.com" is displayed on the screen

Scenario: [PASS] Unsuccessfully register an existing vehicle registration to an owner's WoF app account

  Given I am connected to the WoF app database
  And I am logged in to my account with email "one@test.com" and password "one"
  And the vehicle with plate "ABC123" is in the database
  When I register a vehicle with plate "ABC123", make "FORD", model "MODEL T", manufacture date "1970-01-01", address one "MICHIGAN", address two "USA", type "MA", and fuel type "OTHER"
  And a message "ABC123 is already registered to an account" is displayed on the screen

Scenario: [PASS] Unsuccessfully register a new vehicle to an owner's WoF app account

  Given I am connected to the WoF app database
  And I am logged in to my account with email "one@test.com" and password "one"
  When I register a vehicle with plate "", make "Toyota", model "Corolla", manufacture date "2010-01-01", address one "A", address two "Home", type "MA", and fuel type "petrol"
  Then the vehicle with plate "" is now not in the database

Scenario: [PASS] Unsuccessfully register a new vehicle to an owner's WoF app account

  Given I am connected to the WoF app database
  And I am logged in to my account with email "one@test.com" and password "one"
  When I register a vehicle with plate "NEW456", make "", model "Corolla", manufacture date "2010-01-01", address one "A", address two "Home", type "MA", and fuel type "petrol"
  Then the vehicle with plate "NEW456" is now not in the database

Scenario: [PASS] Unsuccessfully register a new vehicle to an owner's WoF app account

  Given I am connected to the WoF app database
  And I am logged in to my account with email "one@test.com" and password "one"
  When I register a vehicle with plate "NEW456", make "Toyota", model "", manufacture date "2010-01-01", address one "A", address two "Home", type "MA", and fuel type "petrol"
  Then the vehicle with plate "NEW456" is now not in the database

Scenario: [PASS] Unsuccessfully register a new vehicle to an owner's WoF app account

  Given I am connected to the WoF app database
  And I am logged in to my account with email "one@test.com" and password "one"
  When I register a vehicle with plate "NEW456", make "Toyota", model "Corolla", manufacture date "", address one "A", address two "Home", type "MA", and fuel type "petrol"
  Then the vehicle with plate "NEW456" is now not in the database

Scenario: [PASS] Unsuccessfully register a new vehicle to an owner's WoF app account

  Given I am connected to the WoF app database
  And I am logged in to my account with email "one@test.com" and password "one"
  When I register a vehicle with plate "NEW456", make "Toyota", model "Corolla", manufacture date "2010-01-01", address one "", address two "Home", type "MA", and fuel type "petrol"
  Then the vehicle with plate "NEW456" is now not in the database

Scenario: [PASS] Unsuccessfully register a new vehicle to an owner's WoF app account

  Given I am connected to the WoF app database
  And I am logged in to my account with email "one@test.com" and password "one"
  When I register a vehicle with plate "NEW456", make "Toyota", model "Corolla", manufacture date "2010-01-01", address one "A", address two "", type "MA", and fuel type "petrol"
  Then the vehicle with plate "NEW456" is now not in the database

Scenario: [PASS] Successfully list the information for an existing vehicle registration to an owner's WoF app account

  Given I am connected to the WoF app database
  And I am logged in to my account with email "one@test.com" and password "one"
  And the vehicle with plate "ABC123" is in the database
  When I list the information for vehicle "ABC123"
  Then a message containing "ABC123", "FORD", "MODEL T", "1970-01-01", "MICHIGAN", "USA", "MA", "OTHER" is displayed on the screen

Scenario: [PASS] Successfully edit/update an existing vehicle registration make field to an owner's WoF app account

  Given I am connected to the WoF app database
  And I am logged in to my account with email "one@test.com" and password "one"
  And the vehicle with plate "ABC123" is in the database
  And the vehicle "ABC123" field "make" has existing value "FORD" in the database
  When I update/edit vehicle "ABC123" field "make" to the new value "Honda"
  Then the vehicle "ABC123" field "make" will have value "HONDA" in the database

Scenario: [PASS] Successfully edit/update an existing vehicle registration model field to an owner's WoF app account

  Given I am connected to the WoF app database
  And I am logged in to my account with email "one@test.com" and password "one"
  And the vehicle with plate "ABC123" is in the database
  And the vehicle "ABC123" field "model" has existing value "MODEL T" in the database
  When I update/edit vehicle "ABC123" field "model" to the new value "Civic"
  Then the vehicle "ABC123" field "model" will have value "CIVIC" in the database

Scenario: [PASS] Successfully edit/update an existing vehicle registration manufacture date field to an owner's WoF app account

  Given I am connected to the WoF app database
  And I am logged in to my account with email "one@test.com" and password "one"
  And the vehicle with plate "ABC123" is in the database
  And the vehicle "ABC123" field "manufacture_date" has existing value "0" in the database
  When I update/edit vehicle "ABC123" field "manufacture-date" to the new value "2000-12-12"
  Then the vehicle "ABC123" field "manufacture_date" will have value "2000-12-12" in the database

Scenario: [PASS] Successfully edit/update an existing vehicle registration address one field to an owner's WoF app account

  Given I am connected to the WoF app database
  And I am logged in to my account with email "one@test.com" and password "one"
  And the vehicle with plate "ABC123" is in the database
  And the vehicle "ABC123" field "address_one" has existing value "MICHIGAN" in the database
  When I update/edit vehicle "ABC123" field "address-one" to the new value "Different"
  Then the vehicle "ABC123" field "address_one" will have value "DIFFERENT" in the database

Scenario: [PASS] Successfully edit/update an existing vehicle registration address two field to an owner's WoF app account

  Given I am connected to the WoF app database
  And I am logged in to my account with email "one@test.com" and password "one"
  And the vehicle with plate "ABC123" is in the database
  And the vehicle "ABC123" field "address_two" has existing value "USA" in the database
  When I update/edit vehicle "ABC123" field "address-two" to the new value "Place"
  Then the vehicle "ABC123" field "address_two" will have value "PLACE" in the database

Scenario: [PASS] Successfully edit/update an existing vehicle registration vehicle type field to an owner's WoF app account

  Given I am connected to the WoF app database
  And I am logged in to my account with email "one@test.com" and password "one"
  And the vehicle with plate "ABC123" is in the database
  And the vehicle "ABC123" field "vehicle_type" has existing value "MA" in the database
  When I update/edit vehicle "ABC123" field "type" to the new value "O"
  Then the vehicle "ABC123" field "vehicle_type" will have value "O" in the database

Scenario: [PASS] Successfully edit/update an existing vehicle registration fuel type field to an owner's WoF app account

  Given I am connected to the WoF app database
  And I am logged in to my account with email "one@test.com" and password "one"
  And the vehicle with plate "ABC123" is in the database
  And the vehicle "ABC123" field "fuel_type" has existing value "OTHER" in the database
  When I update/edit vehicle "ABC123" field "fuel" to the new value "petrol"
  Then the vehicle "ABC123" field "fuel_type" will have value "PETROL" in the database

Scenario: [PASS] Unsuccessfully edit/update an existing vehicle registration plate field to an owner's WoF app account

  Given I am connected to the WoF app database
  And I am logged in to my account with email "one@test.com" and password "one"
  And the vehicle with plate "ABC123" is in the database
  And the vehicle "ABC123" field "plate" has existing value "ABC123" in the database
  When I update/edit vehicle "ABC123" field "plate" to the new value "NEW789"
  Then the vehicle "ABC123" field "plate" will have value "ABC123" in the database

Scenario: [PASS] Successfully remove an existing vehicle registration to an owner's WoF app account

  Given I am connected to the WoF app database
  And I am logged in to my account with email "one@test.com" and password "one"
  And the vehicle with plate "ABC123" is in the database
  When I remove the vehicle "ABC123"
  Then the vehicle with plate "ABC123" is now not in the database

Scenario: [PASS] Successfully register a vehicle to an owner's WoF app account wth a plate from a removed vehicle

  Given I am connected to the WoF app database
  And I am logged in to my account with email "four@test.com" and password "four"
  And the vehicle with plate "NEW123" is not in the database
  When I register a vehicle with plate "NEW123", make "Toyota", model "Corolla", manufacture date "2010-01-01", address one "A", address two "Home", type "MA", and fuel type "petrol"
  Then the vehicle with plate "NEW123" is now in the database
  And a message "NEW123 successfully registered to four@test.com" is displayed on the screen

Scenario: [PASS] Successfully remove existing vehicle registration(s) when the owner's WoF app account is removed

  Given I am connected to the WoF app database
  And I am logged in to my account with email "one@test.com" and password "one"
  And the vehicle with plate "ABC123" is in the database
  When I remove the registered vehicle owner account
  Then the owner with email "one@test.com" must not be in the database
  And the vehicle with plate "ABC123" is now not in the database

```
</details>

WIP:

Test results are generated from an automated workflow run remotely on Java software engineering projects completed for SENG201 and SENG301 courses at the University of Canterbury. The Java/FX source code remains unmodified since last decade. However, the code changed significantly during each project completion and its "assessment". I almost left university altogether when completing SENG201 if not for the eleventh-hour resolution of an arcane "IDE bug". Until then, I couldn't remotely debug the erroneous output of my first such project, just as I couldn’t avoid the ("just") blatantly elusive crazed lethal attacks, mostly nocturnal, very late after midnight while I slept legally somehow in the most outrageously systemic - probably only non-earthquake-related - inimically uninhabitable accommodation, especially with some - doyen projectiles - causing temporary blindness, such as when at 90% in perfect examination, for example. This is because the fault was never in my aptitude and was always unforeseeable and beyond my control. 

I didn't question the assessment for SENG201 or any such matters back then, not when already recovering (and suffering) from (the most, historically? - logically, evidently) contextually epic consecutive multiple severe injuries - inconsequentially including already almost losing my eyes and associated coordination altogether - under consistently cyclic chronic misrepresentation, (scapegoat/frame) blame and corresponding 24/7 lethal (cyber) wrongdoing global - literally every single step, breath, everywhere, always, everything and nothing - random conspiracies and holistically oppressive (extortion) plagiarism plagues, with a consistently undermined double/triple workload and induced sleep deprivation throughout, 100% independently without any support whatsoever, and with preponderant home invasions and eradication recollected since ~6/7 years, but not always when at the weakest consciously known already with paralyses and far worse circumstances - and not before diseased hairs are left everywhere all over my bed (and even in the water supply) and bricked devices and far worse as always for an evidently obscenely psychotic repeat mimicry surprise such as more recently before recording me in the bathroom with a "we got him" before running to my previous apartment with my mail - yet still at work/school/sport instead and always performing better than; holding off single-handedly, literally, regardless of inhibited motor-skill, and inevitably requiring sleep, food, etc.

On the other hand - with a revived perspective after returning from formal international exchanges and further recovery (and suffering) - only when questioning ambiguous feedback on my SENG301 submission did the grade double in incomprehensible self-exiled gibberish before sharply reducing ~20-25% again because of random irrational trivial irrelevance excluded from instruction and all blamed on women not present, if not the victim, only as instructed. This is a walk in the park compared to the [ineffably illogical “vile” nightmare happening next](https://github.com/profile-icons/github-repo-pins/issues/89), or rather never anywhere there; to end as begun: more than double the requirements for less than half the rights, and every second of my time cathemerally 1984 Catch-22 for more than twice as long as it takes to complete the degrees autistically held (unstable, deranged, backward) schizo - sterilizing - hostage. Remorselessly, the mass exceptionalist plagiarism by then didn’t just parasitically grandiose cultish bigot gang violate my aptitude, but obsessively also “assessed” behaviour (somehow known while supposedly "never there"?!?), salaciously and sadistically - inherently self-defeating inverted pompous rants and raves - while I was having stab-wound-related surgery during exams, for example, not to mention privacy, rights, identity, respect, health, and safety, etc. It's not every day I have surgery during exams, but it's not every day I'm treated instead of the blind intollerance of biased offenders being served, let alone when and what required for - the latest example being severe infections literally spanning head to toe and years in (AI-)malpractice - nothing new now. Obviously, the total injury count far exceeds this and it's no joke how much worse so much more that it's unironically only ever treated as such in non-contextual comparison, but most is further in the past so much now I can barely fathom it all no more than anyone else ever could anything to begin with, especially when recovering back to a contextual standard, the effects being eternal regardless, current issues taking precedence in the sake of self-preservation, barely knowing how to self-identity anymore being left continuously defrauded, defaced, framed and plagiarised, etc., and never being able to keep up with it all let alone any anyway - obviously so bad I can barely manage writing about it, but always knowing nothing is ever truly happening or being done wrong to those possessively in the wrongs for any of this to make sense ever, especially when consequentially convinced they can just win or walk. I wasn't just undermined, sabotaged and obsessively oppressed by consistently relentless (cyber, conspiracy) marauding supported by malicious dishonest (digital) malpractice, to say the least, but also eternally repressed in outrageous business, "legal" (without court or jury, let alone provided evidence not only logically supporting me by natural rational conclusion in contrast to their warped cannibalised agendas when it's only me reporting in the first place - similar to my words being disected for the unwanted genocidal agendas of serial street SA and killers I caught long before the 7th - or even law?!? - or was it them not wanting? - I didn't know we could chose because if so I would never them and their behavior and activities in the first place), historical and digital fraud and dubious, if not nefarious false decisions for this to be impossibly extremely insanely randomly retrospectively possible; basically, the effects blamed if not directly treated as cause, if anything ever. This is all because the issue was never what, as self-gratifyingly complex in context-free (AI-)theomaniac self-contradiction as can be to span months on end, but simply only who (alone ignores significant health and safety complications when extorting - an equivalent of ~6-years in far less - using "behaviour" - only truly ever enacted toward me - in the end of a year-long project they're openly not assessing in the first place?!?); I was never at fault but rather a direct victim of circumstances beyond my control not possibly foreseen let alone reported (& accepted after official approval) but (SA) evident everywhere. Even the then PM is randomly dropping their mic at mere sight of me, where only I should be, studying every relevant engineering and science credit, as selectively requested, including a second degree, and all my potential; never dropping out without dropping dead.

TODO: image of intollerance against standing against intollerance?!? Is it a coincidence those folding their arms the toughest of all are those performing the weakest of all, leaving me to do all the work in a prior embedded systems project without any communication aside for "Simon Say's", or that those standing in the middle of young women in the photo are those exporting me to extort myself?!?

Surprisingly, this is not an isolated event, and, regardless of it being a year-long project, all courses and projects in a year, any random small lab any other, everything ever and never, in each case of falsely claiming “free riding” contrary to - likely being the only one truly recorded in - project documentation and `.git` logs (from probably before the course existed), all complicit and complacent are just as guilty of plagiarism when my contributions are included unattributed in group assessment, especially when they’re presenting it with my slides while blaming their bugs, incompetence, ignorance, hate, madness, criminality, predation and general (gaming, global, remote/hybrid, Ponzi, no) life on me! The following includes my personal average contribution statistics across over 100 collaborative university `.git` projects, all from before Nov 2022 and Gen-AI; a modification of an existing project merely for a more empirical let alone ethical understanding of my victimisation. It was immediately plagiarised in the first instance of an advanced data engineering course project, immediately following a random false ambiguous accusation of "interference" in [my first project immediately following the "vile" nightmare](https://github.com/uni-projects-demos/ai-quarto-3d) years after its completion with distinction that they continued to use (without ever being present or participating) in supervising the greatest deranged violating plagiarism of all!

![](https://raw.githubusercontent.com/R055A/GitStats/refs/heads/actions_branch/generated_images/overview.svg) ![](https://raw.githubusercontent.com/R055A/GitStats/refs/heads/actions_branch/generated_images/languages.svg)

Still elsewhere, now studying advanced software testing, and suffering my first bout of severe Covid and poisoning at the same time, yet still technically last decade and, thus, before remote exams and Gen-AI, but not before consistently reading both my own mind (from before the course probably even existed) and the "work" of other groups in peer review, and awkwardly being denied required resources with a perfectly ignored performance - literally the only one always in at least a double workload to begin with let alone after completing everything every year - I questioned an impossible-to-ignore random base-pass for the 5-hour written exam because not only did the individual grading sum to distinction, but it also involved a random threshold increase with incorrect feedback, such as unsurprisingly mistaking "missing TDD" for an ~5% reduction when explained with "test-driven development"! FTR, nothing has been corrected since, but nothing else has been adequately marked in the first place. Just one of countless, naturally stupid examples only (weaponised) AI-psychosis will know what's "valid" and "sustainable", such as my teaching them in this and many other software engineering, project management, AI/ML, data science, data mining and data engineering, etc. courses - all aforementioned and more; all without HITL; all green, literally severely inside and out!

Now I can't even achieve recognition for the likes of basic logic albeit the material being expertly taught from the beginning of multiple completed levels of engineering and theoretical math and stats, including discrete math with cryptography and graph theory, not to mention advanced credits logic is not just a natural prerequisite for but also necessary to pass, let alone with distinction! Fundamentally, all of the more than 100 statistically analysed `.git` projects alone require logic, yet the collective philosophy of those illiterate to this is that "coders" can't - over-dramatic pause - read, which is unsurprising if they're claiming my authorship, not that writing alone proves anyone can read in such logic. The material is elementary for the likes of me, or everyone else instead no different if it was. Logic was naturally also included in my teaching there, for those who thought using AI would render me doing all their word invalid, when I completed most of everything before Gen-AI was publicly available and technically had enough credits for two masters before I could officially enrol because of such oppression. Why I put myself through such implacably genocidal global 24/7 torture when any basic LLM model can now do this almost as fast as I can recover. However, not even my university acknowledges my recorded prerequisites completed there let alone abroad for this eternal "vile" nightmare to exist on repeat, and its site has seen better days because they're now relying on those relying on people like me to do the work for them so they have more time to falsely claim we don't do anything (right for them; as planned) instead. They even charge me for my apartment cleaning, both moving in and out, which is a lot being both professional and regimental since 12 with more foreign body injuries (yet still performing better than all in that and awarded int. sport in first season, etc.), and almost dying being the only to fall for cleaning the drains in seemingly a lifetime and my finances and tax returns being s/wiped in repeat cybercrime offending, but someone has to pay for all the tokens it takes them to hack and learn what cleaning, work and even a university is.

![chch_airport](https://github.com/user-attachments/assets/3112c1a4-3fad-46a9-97da-51a66a34d67b)

# Install

```bash
npm install
```

# Dev

```bash
npm run dev
```

# Build

```bash
npm run build
npm run preview
```

# Contribute

Before making an Issue-linked Pull Request, verify it passes CI checks:

```bash
npm run verify:fix
```
